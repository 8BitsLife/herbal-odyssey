// A large, spacious charbagh you wander to discover: a landmark tree, wide
// walkways, a broad lake crossed by four causeways with plants growing on
// platforms over the water, distant beds, a grove, and a far stone boundary.
// Dressed for realism: visible sun + haze, drifting clouds, pollen motes,
// butterflies, wildflowers, and thirty botanically-built specimens.
import * as THREE from "three";
import { grassTexture, soilTexture, stoneTexture } from "./textures.js";
import { createTree } from "./tree.js";
import { placePlants } from "./plants.js";

// ---------- layout (metres from centre) — big and airy ----------
export const BOUNDARY_R = 150;
export const POND = { inner: 60, outer: 95 }; // a 35 m-wide lake
export const RING_A = 30; // inner ring walk
export const RING_B = 118; // outer ring walk
export const BEDS = { inner: 18, mid: 45, outer: 106, grove: 132 };
export const POND_MID = (POND.inner + POND.outer) / 2;
export const BRIDGES = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
export const BRIDGE_HALF = 0.11; // angular half-width of each causeway gap
const RADIAL_HALF = 7; // metres — broad causeways (14 m wide)
const RING_HALF = 4; // metres — broad ring walks (8 m wide)
const DIRT_STRIPS = [Math.PI * 0.25, Math.PI * 1.75];

function tuftTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 64, 64);
  for (let i = 0; i < 7; i++) {
    const x = 8 + Math.random() * 48;
    ctx.strokeStyle = ["#4f9b3f", "#3c7a30", "#6bb552"][(Math.random() * 3) | 0];
    ctx.lineWidth = 2 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(x, 64);
    ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 14, 30, x + (Math.random() - 0.5) * 20, 4);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// small meadow blossoms on thin stalks — scattered through the lawn
function blossomTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 64, 64);
  const heads = [
    { x: 18, h: 16, col: "#f2ead8" },
    { x: 34, h: 8, col: "#e8c84a" },
    { x: 48, h: 20, col: "#f2ead8" },
  ];
  for (const f of heads) {
    ctx.strokeStyle = "#4f7a3a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(f.x, 64);
    ctx.quadraticCurveTo(f.x + 3, 38, f.x, f.h + 6);
    ctx.stroke();
    ctx.fillStyle = f.col;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(f.x + Math.cos(a) * 3.4, f.h + Math.sin(a) * 3.4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#d8a13a";
    ctx.beginPath();
    ctx.arc(f.x, f.h, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function cloudTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 128);
  for (let i = 0; i < 60; i++) {
    const x = 40 + Math.random() * 176;
    const y = 45 + Math.random() * 45;
    const r = 12 + Math.random() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(255,255,255,0.32)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function waterMaterial(skyTop, skyBottom, sunDir, sunColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uSkyTop: { value: new THREE.Color(skyTop) },
      uSkyBottom: { value: new THREE.Color(skyBottom) },
      uSun: { value: sunDir.clone().normalize() },
      uSunColor: { value: new THREE.Color(sunColor) },
      uDeep: { value: new THREE.Color(0x0d3a42) },
      uShallow: { value: new THREE.Color(0x2f7d72) },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      precision highp float;
      varying vec3 vWorld;
      uniform float uTime;
      uniform vec3 uSkyTop, uSkyBottom, uSun, uSunColor, uDeep, uShallow;
      void main(){
        vec2 p = vWorld.xz;
        float t = uTime;
        vec3 n = vec3(0.0, 1.0, 0.0);
        n.x += 0.05*sin(p.x*0.35 + t*1.1) + 0.03*sin(p.x*1.1 - p.y*0.6 + t*0.8);
        n.z += 0.05*cos(p.y*0.35 + t*0.9) + 0.03*cos(p.y*0.9 + p.x*0.5 + t*1.0);
        n = normalize(n);
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
        vec3 sky = mix(uSkyBottom, uSkyTop, clamp(fres*1.2, 0.0, 1.0));
        vec3 base = mix(uDeep, uShallow, 0.4);
        vec3 col = mix(base, sky, clamp(fres*0.9 + 0.12, 0.0, 1.0));
        vec3 h = normalize(viewDir + uSun);
        col += uSunColor * pow(max(dot(n, h), 0.0), 200.0) * 1.7;
        col += uSunColor * pow(max(dot(n, h), 0.0), 40.0) * 0.10;
        gl_FragColor = vec4(col, 0.85 + fres*0.14);
      }`,
  });
}

function radialPath(scene, stoneMat, ang, r0, r1, halfW, y) {
  const dir = new THREE.Vector2(Math.cos(ang), Math.sin(ang));
  const slabLen = 3.2;
  const steps = Math.max(1, Math.round((r1 - r0) / slabLen));
  const geo = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < steps; i++) {
    const r = r0 + (i + 0.5) * ((r1 - r0) / steps);
    const slab = new THREE.Mesh(geo, stoneMat);
    slab.position.set(dir.x * r, y, dir.y * r);
    slab.rotation.y = -ang + (Math.random() - 0.5) * 0.03;
    slab.scale.set(((r1 - r0) / steps) * 0.92, 0.3, halfW * 2 * 0.94);
    slab.receiveShadow = true;
    slab.castShadow = true;
    scene.add(slab);
  }
}

function ringPath(scene, stoneMat, radius, halfW, y) {
  const mortar = new THREE.Mesh(
    new THREE.RingGeometry(radius - halfW - 0.4, radius + halfW + 0.4, 160),
    new THREE.MeshStandardMaterial({ color: 0x2a2620, roughness: 1 }),
  );
  mortar.rotation.x = -Math.PI / 2;
  mortar.position.y = y - 0.03;
  mortar.receiveShadow = true;
  scene.add(mortar);
  const n = Math.max(60, Math.round((2 * Math.PI * radius) / 3.0));
  const slabLen = (2 * Math.PI * radius) / n;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const slab = new THREE.Mesh(geo, stoneMat);
    slab.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
    slab.rotation.y = -a + (Math.random() - 0.5) * 0.05;
    slab.scale.set(halfW * 2 * 0.88, 0.24, slabLen * 0.88);
    slab.receiveShadow = true;
    scene.add(slab);
  }
}

export function createWorld(scene, renderer) {
  const SKY_TOP = 0x3f83d6;
  const SKY_BOTTOM = 0xdcecf7;

  const sunEl = THREE.MathUtils.degToRad(52);
  const sunAz = THREE.MathUtils.degToRad(150);
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, Math.PI / 2 - sunEl, sunAz);
  const SUN_COLOR = 0xfff2dc;

  // ---------- gradient day sky with a visible sun + warm haze ----------
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      top: { value: new THREE.Color(SKY_TOP) },
      bottom: { value: new THREE.Color(SKY_BOTTOM) },
      uSun: { value: sunDir.clone().normalize() },
      uSunCol: { value: new THREE.Color(0xfff1d0) },
    },
    vertexShader: "varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: `
      varying vec3 vP;
      uniform vec3 top, bottom, uSun, uSunCol;
      void main(){
        vec3 d = normalize(vP);
        float h = clamp((d.y+0.12)/1.12, 0.0, 1.0);
        vec3 col = mix(bottom, top, pow(h, 0.55));
        float s = max(dot(d, uSun), 0.0);
        col += uSunCol * pow(s, 900.0) * 1.6;   // the sun disc
        col += uSunCol * pow(s, 60.0) * 0.28;   // inner glow
        col += uSunCol * pow(s, 6.0)  * 0.10;   // wide warm haze
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(6000, 32, 16), skyMat));

  scene.fog = new THREE.Fog(0xd9e7f0, 210, 700);

  scene.add(new THREE.HemisphereLight(0xcfe4ff, 0x63804d, 0.92));
  scene.add(new THREE.AmbientLight(0xfff4e2, 0.32));

  const sun = new THREE.DirectionalLight(SUN_COLOR, 3.2);
  sun.position.copy(sunDir).multiplyScalar(240);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 640;
  sun.shadow.camera.left = -170;
  sun.shadow.camera.right = 170;
  sun.shadow.camera.top = 170;
  sun.shadow.camera.bottom = -170;
  sun.shadow.bias = -0.0004;
  scene.add(sun);
  scene.add(sun.target);

  // ---------- slow drifting clouds ----------
  const cloudTex = cloudTexture();
  const clouds = [];
  for (let i = 0; i < 9; i++) {
    const mat = new THREE.SpriteMaterial({
      map: cloudTex, transparent: true, depthWrite: false,
      opacity: 0.5 + Math.random() * 0.3, fog: false,
    });
    const sp = new THREE.Sprite(mat);
    const a = Math.random() * Math.PI * 2;
    const rr = 380 + Math.random() * 420;
    sp.position.set(Math.cos(a) * rr, 190 + Math.random() * 130, Math.sin(a) * rr);
    const s = 190 + Math.random() * 220;
    sp.scale.set(s, s * 0.42, 1);
    sp.userData.drift = 0.9 + Math.random() * 1.4;
    scene.add(sp);
    clouds.push(sp);
  }

  // ---------- grass floor ----------
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 0.95 });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(300, 96), grassMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // ---------- broad soil beds ----------
  const soilMat = new THREE.MeshStandardMaterial({ map: soilTexture(), color: 0x8a6a48, roughness: 1 });
  const bedRing = (r, halfW) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(r - halfW, r + halfW, 96), soilMat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.02;
    m.receiveShadow = true;
    scene.add(m);
  };
  const court = new THREE.Mesh(new THREE.CircleGeometry(BEDS.inner + 6, 64), soilMat);
  court.rotation.x = -Math.PI / 2;
  court.position.y = 0.015;
  court.receiveShadow = true;
  scene.add(court);
  bedRing(BEDS.mid, 6);
  bedRing(BEDS.outer, 6.5);

  // dirt paths out to the grove — broad
  const UP = new THREE.Vector3(0, 1, 0);
  for (const ang of DIRT_STRIPS) {
    const r0 = RING_B - 6;
    const r1 = BOUNDARY_R - 6;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(r1 - r0, 16), soilMat);
    strip.rotation.x = -Math.PI / 2;
    strip.rotateOnWorldAxis(UP, -ang);
    const rMid = (r0 + r1) / 2;
    strip.position.set(Math.cos(ang) * rMid, 0.018, Math.sin(ang) * rMid);
    strip.receiveShadow = true;
    scene.add(strip);
  }
  const patch = new THREE.Mesh(new THREE.CircleGeometry(20, 32), soilMat);
  patch.rotation.x = -Math.PI / 2;
  patch.position.set(Math.cos(Math.PI * 0.75) * 122, 0.018, Math.sin(Math.PI * 0.75) * 122);
  patch.receiveShadow = true;
  scene.add(patch);

  // ---------- broad stone walks ----------
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTexture(), color: 0xb8b1a4, roughness: 0.92 });
  ringPath(scene, stoneMat, RING_A, RING_HALF, 0.13);
  ringPath(scene, stoneMat, RING_B, RING_HALF, 0.13);
  for (const ang of BRIDGES) {
    radialPath(scene, stoneMat, ang, BEDS.inner - 2, RING_B + 2, RADIAL_HALF, 0.16);
  }

  // ---------- the lake ----------
  const basin = new THREE.Mesh(
    new THREE.RingGeometry(POND.inner - 2, POND.outer + 2, 128),
    new THREE.MeshStandardMaterial({ color: 0x152e2a, roughness: 1 }),
  );
  basin.rotation.x = -Math.PI / 2;
  basin.position.y = -0.05;
  basin.receiveShadow = true;
  scene.add(basin);

  const water = new THREE.Mesh(
    new THREE.RingGeometry(POND.inner, POND.outer, 160, 4),
    waterMaterial(SKY_TOP, SKY_BOTTOM, sunDir, SUN_COLOR),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.12;
  scene.add(water);

  // kerbs run only along the water's edge — four arcs per ring, each ending
  // flush against the causeway pavement instead of crossing it
  const kerbMat = new THREE.MeshStandardMaterial({ map: stoneTexture(), color: 0xa79f92, roughness: 0.95 });
  for (const r of [POND.inner, POND.outer]) {
    const gapHalf = (RADIAL_HALF + 0.5) / r; // stop right at the pavement edge
    const span = Math.PI / 2 - gapHalf * 2;
    for (const b of BRIDGES) {
      const geo = new THREE.TorusGeometry(r, 0.8, 8, 48, span);
      geo.rotateZ(b + gapHalf);
      const kerb = new THREE.Mesh(geo, kerbMat);
      kerb.rotation.x = Math.PI / 2;
      kerb.position.y = 0.28;
      kerb.castShadow = true;
      kerb.receiveShadow = true;
      scene.add(kerb);
    }
  }
  // …and straight rails along both sides of every causeway crossing, joining
  // the arc ends so the stone lip surrounds the water completely
  {
    const railLat = RADIAL_HALF + 0.5;
    const railLen = POND.outer - POND.inner + 1.6; // slight overlap into the arc ends
    const rMid = (POND.inner + POND.outer) / 2;
    const railGeo = new THREE.CylinderGeometry(0.8, 0.8, railLen, 8);
    railGeo.rotateZ(Math.PI / 2); // lie along the causeway direction
    for (const b of BRIDGES) {
      for (const side of [1, -1]) {
        const rail = new THREE.Mesh(railGeo, kerbMat);
        rail.position.set(
          Math.cos(b) * rMid - Math.sin(b) * side * railLat,
          0.28,
          Math.sin(b) * rMid + Math.cos(b) * side * railLat,
        );
        rail.rotation.y = -b;
        rail.castShadow = true;
        rail.receiveShadow = true;
        scene.add(rail);
      }
    }
  }

  // ---------- rocks in the grove (off the paths AND off the dirt strips) ----------
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8a877e, roughness: 0.95, flatShading: true });
  const mossRockMat = new THREE.MeshStandardMaterial({ color: 0x6f7a52, roughness: 1, flatShading: true });
  const boulderGeo = new THREE.DodecahedronGeometry(1, 0);
  const shardGeo = new THREE.TetrahedronGeometry(1, 0);
  const nearAngle = (a, list, half) => {
    for (const b of list) {
      let d = Math.abs(a - b);
      d = Math.min(d, Math.PI * 2 - d);
      if (d < half) return true;
    }
    return false;
  };
  const onPath = (r, a) => nearAngle(a, BRIDGES, RADIAL_HALF / r + 0.02);
  const onDirt = (r, a) => nearAngle(a, DIRT_STRIPS, 10 / r);
  for (let i = 0; i < 90; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = RING_B + 6 + Math.random() * (BOUNDARY_R - RING_B - 12);
    if (onPath(r, a) || onDirt(r, a)) continue;
    const boulder = Math.random() > 0.4;
    const w = boulder ? 1.4 + Math.random() * 2.6 : 1.0 + Math.random() * 1.8;
    const rock = new THREE.Mesh(boulder ? boulderGeo : shardGeo, Math.random() > 0.5 ? rockMat : mossRockMat);
    rock.scale.set(w, w * (boulder ? 0.8 : 1.5), w);
    rock.position.set(Math.cos(a) * r, rock.scale.y * 0.5, Math.sin(a) * r);
    rock.rotation.set(Math.random(), Math.random() * Math.PI, Math.random());
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // ---------- circular stone boundary ----------
  const boundaryMat = new THREE.MeshStandardMaterial({ map: stoneTexture(), color: 0x9a938a, roughness: 0.96 });
  const kerbRing = new THREE.Mesh(new THREE.RingGeometry(BOUNDARY_R - 3, BOUNDARY_R + 3, 200), boundaryMat);
  kerbRing.rotation.x = -Math.PI / 2;
  kerbRing.position.y = 0.06;
  kerbRing.receiveShadow = true;
  scene.add(kerbRing);
  const bRockGeo = new THREE.DodecahedronGeometry(1, 0);
  const nB = 360;
  for (let i = 0; i < nB; i++) {
    const a = (i / nB) * Math.PI * 2;
    const r = BOUNDARY_R + (Math.random() - 0.5) * 2;
    const w = 2.2 + Math.random() * 2.4;
    const rock = new THREE.Mesh(bRockGeo, boundaryMat);
    rock.scale.set(w, w * (1.1 + Math.random() * 0.9), w);
    rock.position.set(Math.cos(a) * r, rock.scale.y * 0.6, Math.sin(a) * r);
    rock.rotation.set(Math.random() * 0.4, Math.random() * Math.PI, Math.random() * 0.4);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
  }

  // ---------- instanced grass tufts + wildflowers ----------
  const near = (r, c, w) => r > c - w && r < c + w;
  const blocked = (r, a) =>
    r < BEDS.inner + 5 ||
    near(r, RING_A, RING_HALF + 2) ||
    near(r, BEDS.mid, 7) ||
    (r > POND.inner - 2 && r < POND.outer + 2) ||
    near(r, BEDS.outer, 7.5) ||
    near(r, RING_B, RING_HALF + 2) ||
    r > BOUNDARY_R - 4 ||
    onPath(r, a);

  const scatterInstanced = (geoW, geoH, tex, count, minS, maxS) => {
    const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
    const geo = new THREE.PlaneGeometry(geoW, geoH);
    geo.translate(0, geoH / 2, 0);
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    let n = 0;
    let guard = 0;
    while (n < count && guard < count * 6) {
      guard++;
      const a = Math.random() * Math.PI * 2;
      const r = BEDS.inner + Math.random() * (BOUNDARY_R - BEDS.inner - 5);
      if (blocked(r, a)) continue;
      dummy.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      dummy.rotation.y = Math.random() * Math.PI;
      const s = minS + Math.random() * (maxS - minS);
      dummy.scale.set(s, s * (0.8 + Math.random() * 0.6), s);
      dummy.updateMatrix();
      mesh.setMatrixAt(n++, dummy.matrix);
    }
    mesh.count = n;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  // kept short and thinner than before — a mown lawn, so the specimens
  // themselves are what catches the eye
  scatterInstanced(0.9, 0.9, tuftTexture(), 14000, 0.45, 1.15);
  scatterInstanced(0.8, 0.8, blossomTexture(), 1800, 0.45, 0.8);

  // ---------- drifting pollen motes, caught in the light ----------
  const POLLEN_N = 380;
  const pollenPos = new Float32Array(POLLEN_N * 3);
  const pollenPhase = new Float32Array(POLLEN_N);
  for (let i = 0; i < POLLEN_N; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 8 + Math.random() * 132;
    pollenPos[i * 3] = Math.cos(a) * r;
    pollenPos[i * 3 + 1] = 0.4 + Math.random() * 3.2;
    pollenPos[i * 3 + 2] = Math.sin(a) * r;
    pollenPhase[i] = Math.random();
  }
  const pollenGeo = new THREE.BufferGeometry();
  pollenGeo.setAttribute("position", new THREE.BufferAttribute(pollenPos, 3));
  pollenGeo.setAttribute("aPhase", new THREE.BufferAttribute(pollenPhase, 1));
  const pollenMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      attribute float aPhase;
      uniform float uTime;
      varying float vA;
      void main(){
        vec3 p = position;
        p.y += sin(uTime*0.35 + aPhase*6.283)*0.5;
        p.x += sin(uTime*0.21 + aPhase*12.0)*0.7;
        p.z += cos(uTime*0.26 + aPhase*9.0)*0.7;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (150.0 / -mv.z) * (0.55 + aPhase*0.9);
        vA = 0.5 + 0.5*sin(uTime*0.8 + aPhase*20.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.08, d) * (0.22 + 0.3*vA);
        gl_FragColor = vec4(1.0, 0.96, 0.82, a);
      }`,
  });
  const pollen = new THREE.Points(pollenGeo, pollenMat);
  pollen.frustumCulled = false;
  scene.add(pollen);

  // ---------- butterflies ----------
  const BFLY_COLORS = [0xe8892f, 0x6a8fd8, 0xe8c84a, 0xf0ece2, 0xc96a8a, 0xe8892f, 0x8ab8e0];
  const wingGeo = new THREE.CircleGeometry(0.12, 7);
  wingGeo.scale(1, 0.72, 1);
  wingGeo.translate(0.1, 0, 0); // hinge at the body
  const butterflies = [];
  for (let i = 0; i < 7; i++) {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ color: BFLY_COLORS[i], side: THREE.DoubleSide });
    const wl = new THREE.Mesh(wingGeo, mat);
    const wr = new THREE.Mesh(wingGeo, mat);
    wr.rotation.z = Math.PI;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.11, 5), new THREE.MeshBasicMaterial({ color: 0x2a2018 }));
    body.rotation.x = Math.PI / 2;
    g.add(wl, wr, body);
    scene.add(g);
    const a = Math.random() * Math.PI * 2;
    butterflies.push({
      group: g, wl, wr,
      cx: Math.cos(a) * (22 + Math.random() * 100),
      cz: Math.sin(a) * (22 + Math.random() * 100),
      orbit: 5 + Math.random() * 10,
      speed: 0.2 + Math.random() * 0.25,
      y: 1.3 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      flap: 9 + Math.random() * 5,
    });
  }

  // ---------- central tree (scaled up to a landmark) ----------
  const tree = createTree();
  tree.scale.setScalar(1.7);
  scene.add(tree);

  // ---------- the thirty specimens, laid out per the garden map ----------
  const plants = placePlants({
    rings: { inner: BEDS.inner, mid: BEDS.mid, outer: BEDS.outer },
    bridges: BRIDGES,
    causewayHalf: RADIAL_HALF,
  });
  plants.forEach((p) => scene.add(p.group));

  // ---------- distant background trees ----------
  const farTrunk = new THREE.MeshStandardMaterial({ color: 0x6a4f38, roughness: 1 });
  const farLeafA = new THREE.MeshStandardMaterial({ color: 0x35773a, roughness: 0.9, flatShading: true });
  const farLeafB = new THREE.MeshStandardMaterial({ color: 0x2c6631, roughness: 0.9, flatShading: true });
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2 + Math.random();
    const rr = BOUNDARY_R + 14 + Math.random() * 90;
    const t = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.4, 9, 6), farTrunk);
    tr.position.y = 4.5;
    t.add(tr);
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(6, 1), Math.random() > 0.5 ? farLeafA : farLeafB);
    crown.position.y = 11.5;
    crown.scale.y = 0.85;
    t.add(crown);
    t.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr);
    t.scale.setScalar(0.9 + Math.random() * 1.0);
    scene.add(t);
  }

  const canopy = tree.userData.canopy;

  // all environmental animation, driven from the main loop
  function update(t, dt, camera) {
    water.material.uniforms.uTime.value = t;
    pollenMat.uniforms.uTime.value = t;

    canopy.rotation.z = Math.sin(t * 0.35) * 0.02;
    canopy.rotation.x = Math.cos(t * 0.27) * 0.015;
    canopy.children.forEach((c) => {
      if (c.userData.billboard) c.quaternion.copy(camera.quaternion);
    });

    // wind through the specimens
    for (const rec of plants) {
      const u = rec.group.userData;
      rec.group.rotation.z = Math.sin(t * 0.55 + u.swayPhase) * u.swayAmt
        + Math.sin(t * 1.4 + u.swayPhase * 1.7) * u.swayAmt * 0.4;
    }

    // clouds drift with the wind
    for (const c of clouds) {
      c.position.x += c.userData.drift * dt;
      if (c.position.x > 900) c.position.x = -900;
    }

    // butterflies wander and flap
    for (const b of butterflies) {
      const a = t * b.speed + b.phase;
      const x = b.cx + Math.cos(a) * b.orbit;
      const z = b.cz + Math.sin(a * 0.8) * b.orbit;
      const y = b.y + Math.sin(t * 0.9 + b.phase) * 0.5 + Math.sin(t * 3.1 + b.phase) * 0.1;
      // face the direction of travel
      const dx = x - b.group.position.x;
      const dz = z - b.group.position.z;
      b.group.position.set(x, y, z);
      if (dx * dx + dz * dz > 1e-8) b.group.rotation.y = Math.atan2(dx, dz) + Math.PI / 2;
      const flap = Math.sin(t * b.flap + b.phase) * 1.05;
      b.wl.rotation.y = flap;
      b.wr.rotation.y = -flap;
    }
  }

  return {
    plants,
    canopy,
    sun,
    water,
    update,
    colliders: [
      { center: new THREE.Vector3(0, 0, 0), radius: tree.userData.trunkRadius * 1.7 },
      { type: "moat", inner: POND.inner, outer: POND.outer, bridges: BRIDGES, half: BRIDGE_HALF },
    ],
  };
}
