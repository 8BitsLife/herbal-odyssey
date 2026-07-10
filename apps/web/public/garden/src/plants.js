// Realistic flora, ported from the hand-built specimen models (plant-3d/*.html):
// shaped + folded leaf geometry with vertex-colour shading (midrib glow, edge
// darkening, speckle), segmented wandering tapered stems, species-true flowers
// and fruit, climber poles, succulent rosettes and pinnate fronds.
//
// Everything a plant is made of gets baked with mergeGeometries into just TWO
// meshes (foliage + solid) sharing two vertex-coloured materials — so thirty
// richly detailed specimens cost ~60 draw calls, not sixty thousand.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { PLANTS } from "./data.js";

const UP = new THREE.Vector3(0, 1, 0);

export const FOLIAGE_MAT = new THREE.MeshStandardMaterial({
  vertexColors: true,
  side: THREE.DoubleSide,
  roughness: 0.55,
  metalness: 0,
});
export const SOLID_MAT = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.85,
  metalness: 0,
});

/* ------------------------------------------------------------------ */
/* small geometry utilities                                            */
/* ------------------------------------------------------------------ */

const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _cA = new THREE.Color();
const _cB = new THREE.Color();

function nonIndexed(geo) {
  return geo.index ? geo.toNonIndexed() : geo;
}

// constant colour + per-vertex jitter, with optional dark→light gradient
// along local Y (grounds stems visually).
function colorize(geo, hexA, hexB = hexA, jitter = 0.05) {
  const pos = geo.attributes.position;
  _cA.set(hexA);
  _cB.set(hexB);
  geo.computeBoundingBox();
  const y0 = geo.boundingBox.min.y;
  const y1 = Math.max(geo.boundingBox.max.y, y0 + 1e-5);
  const arr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - y0) / (y1 - y0);
    const j = 1 - jitter / 2 + Math.random() * jitter;
    arr[i * 3] = (_cA.r + (_cB.r - _cA.r) * t) * j;
    arr[i * 3 + 1] = (_cA.g + (_cB.g - _cA.g) * t) * j;
    arr[i * 3 + 2] = (_cA.b + (_cB.b - _cA.b) * t) * j;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  return geo;
}

// clone `geo`, transform it into place, optionally scale its colours, and
// push it into a bake bucket.
function put(bucket, geo, pos, quat, scale, tint = 1) {
  const g = geo.clone();
  _v.set(scale, scale, scale);
  _m4.compose(pos, quat, _v);
  g.applyMatrix4(_m4);
  if (tint !== 1) {
    const c = g.attributes.color;
    for (let i = 0; i < c.count * 3; i++) c.array[i] *= tint;
  }
  bucket.push(g);
}

const qFromDir = (dir) => _q.setFromUnitVectors(UP, dir).clone();

// mesh.quaternion.setFromUnitVectors(UP, dir) then local rotateX / rotateY —
// exactly how the specimen models orient their leaves.
function leafQuat(outDir, droop, twist) {
  const q = new THREE.Quaternion().setFromUnitVectors(UP, outDir);
  q.multiply(_q2.setFromAxisAngle(new THREE.Vector3(1, 0, 0), droop));
  q.multiply(_q2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), twist));
  return q;
}

/* ------------------------------------------------------------------ */
/* leaf geometry — width profile + serration + cordate lobe outline,   */
/* arch/curl/fold displacement, botanical vertex-colour shading        */
/* ------------------------------------------------------------------ */

const LEAF_DEFAULTS = {
  len: 0.14, wid: 0.07, tip: 0.8, serr: 0, teeth: 12, lobe: 0,
  arch: 0.14, curl: 0.3, fold: 0.14, rib: 0.16, seg: 12,
  c0: "#4d7f3a", c1: "#37592a",
};

function makeLeafGeo(spec) {
  const o = { ...LEAF_DEFAULTS, ...spec };
  const { len, wid } = o;
  const n = o.seg;
  const right = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let r = (wid / 2) * Math.sin(Math.PI * Math.pow(t, o.tip));
    if (o.lobe > 0) r += o.lobe * (wid / 2) * Math.sin(Math.PI * Math.min(t / 0.3, 1)) * (1 - t) * 0.5;
    if (o.serr > 0 && t > 0.1 && t < 0.94)
      r += o.serr * wid * 0.055 * Math.max(0, Math.sin(t * o.teeth * Math.PI * 2)) * (1 - t * 0.4);
    right.push(new THREE.Vector2(Math.max(r, 0), t * len));
  }
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  for (const p of right) shape.lineTo(p.x, p.y);
  for (let i = n; i >= 0; i--) shape.lineTo(-right[i].x, right[i].y);
  shape.lineTo(0, 0);

  const geo = nonIndexed(new THREE.ShapeGeometry(shape, 2));
  const pos = geo.attributes.position;
  _cA.set(o.c0);
  _cB.set(o.c1);
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = Math.min(1, y / len);
    // gentle upward bow near the base, drooping arch toward the tip,
    // channelled fold along the midrib (from the turmeric model)
    const z = Math.sin(t * Math.PI * 0.55) * len * 0.09 * o.arch * 4
      - Math.pow(t, 2.4) * len * o.curl * 0.45
      - (x * x) / (wid * wid) * wid * o.fold;
    pos.setZ(i, z);
    const ribGlow = o.rib * Math.max(0, 1 - Math.abs(x) / (wid * 0.11));
    const edgeDark = 0.1 * (Math.abs(x) / (wid / 2));
    const speckle = Math.random() < 0.04 ? 0.1 + Math.random() * 0.12 : 0;
    const shade = 0.88 + Math.random() * 0.18 + ribGlow + speckle - edgeDark;
    colors[i * 3] = (_cA.r + (_cB.r - _cA.r) * t) * shade;
    colors[i * 3 + 1] = (_cA.g + (_cB.g - _cA.g) * t) * shade;
    colors[i * 3 + 2] = (_cA.b + (_cB.b - _cA.b) * t) * shade;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// thick succulent blade with marginal teeth (from the aloe model)
function makeSucculentGeo(spec) {
  const len = spec.len, wid = spec.wid;
  const n = 26;
  const right = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let r = (wid / 2) * Math.sin(Math.PI * Math.pow(t, 0.4));
    if (t > 0.04 && t < 0.96)
      r += Math.max(0, Math.sin((t / 0.06) * Math.PI * 2)) * wid * 0.08 * (1 - t * 0.55);
    right.push(new THREE.Vector2(Math.max(r, 0), t * len));
  }
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  for (const p of right) shape.lineTo(p.x, p.y);
  for (let i = n; i >= 0; i--) shape.lineTo(-right[i].x, right[i].y);
  shape.lineTo(0, 0);
  const th = wid * 0.42;
  let geo = new THREE.ExtrudeGeometry(shape, {
    depth: th, bevelEnabled: true, bevelThickness: th * 0.3,
    bevelSize: wid * 0.03, bevelSegments: 1, steps: 1, curveSegments: 4,
  });
  geo.translate(0, 0, -th / 2);
  geo = nonIndexed(geo);
  const pos = geo.attributes.position;
  _cA.set(spec.c0);
  _cB.set(spec.c1);
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const t = Math.min(1, Math.max(0, pos.getY(i) / len));
    // pale aloe spots
    const spot = Math.random() < 0.05 ? 0.3 + Math.random() * 0.2 : 0;
    const shade = 0.9 + Math.random() * 0.16 + spot;
    colors[i * 3] = (_cA.r + (_cB.r - _cA.r) * t) * shade + spot * 0.08;
    colors[i * 3 + 1] = (_cA.g + (_cB.g - _cA.g) * t) * shade + spot * 0.08;
    colors[i * 3 + 2] = (_cA.b + (_cB.b - _cA.b) * t) * shade + spot * 0.05;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// pinnate frond — a thin rachis with leaflet pairs, baked once per species
// (how neem / amla / shallaki read as feathery without thousands of meshes).
function makeFrondGeo(spec, pin) {
  const parts = [];
  const rachisLen = pin.rachis;
  const rachis = nonIndexed(new THREE.CylinderGeometry(0.0016, 0.0028, rachisLen, 4));
  colorize(rachis, spec.c1, spec.c0);
  rachis.translate(0, rachisLen / 2, 0);
  parts.push(rachis);
  const leaflet = makeLeafGeo({ ...spec, seg: 7 });
  const nPairs = Math.ceil(pin.leaflets / 2);
  for (let i = 0; i < nPairs; i++) {
    const t = 0.25 + (i / nPairs) * 0.75;
    const s = 1 - t * 0.35;
    for (const side of [1, -1]) {
      const g = leaflet.clone();
      _v.set(s, s, s);
      _m4.compose(
        new THREE.Vector3(0, t * rachisLen, 0),
        leafQuat(new THREE.Vector3(side, 0.25, 0).normalize(), -0.5, (Math.random() - 0.5) * 0.4),
        _v,
      );
      g.applyMatrix4(_m4);
      parts.push(g);
    }
  }
  // terminal leaflet
  const tip = leaflet.clone();
  _v.set(0.7, 0.7, 0.7);
  _m4.compose(new THREE.Vector3(0, rachisLen, 0), leafQuat(new THREE.Vector3(0, 1, 0.3).normalize(), -0.3, 0), _v);
  tip.applyMatrix4(_m4);
  parts.push(tip);
  return mergeGeometries(parts, false);
}

/* ------------------------------------------------------------------ */
/* shared primitive templates                                          */
/* ------------------------------------------------------------------ */

const SPHERE = nonIndexed(new THREE.SphereGeometry(1, 6, 5));
const PETAL = nonIndexed(new THREE.CircleGeometry(1, 6));
PETAL.scale(0.55, 1, 1); // elliptical petal

function ball(bucket, pos, r, hex, tint = 1) {
  const g = SPHERE.clone();
  colorize(g, hex, hex, 0.12);
  _v.set(r, r, r);
  _m4.makeScale(r, r, r).setPosition(pos);
  g.applyMatrix4(_m4);
  if (tint !== 1) for (let i = 0; i < g.attributes.color.count * 3; i++) g.attributes.color.array[i] *= tint;
  bucket.push(g);
}

/* ------------------------------------------------------------------ */
/* stems — segmented, tapering, wandering (from every specimen model)  */
/* ------------------------------------------------------------------ */

function addStem(B, opts) {
  const {
    start, dir, segs, len0, lenTaper = 0.94, r0, rTaper = 0.87,
    wobble = 0.28, minY = 0.45, colA, colB, woody = 0,
  } = opts;
  const pos = start.clone();
  const d = dir.clone().normalize();
  let radius = r0;
  let segLen = len0;
  const nodes = [];
  for (let i = 0; i < segs; i++) {
    const rNext = Math.max(radius * rTaper, 0.0022);
    const geo = nonIndexed(new THREE.CylinderGeometry(rNext, radius, segLen, 6));
    colorize(geo, i < woody ? colA : colB, i < woody ? colA : colB, 0.1);
    const mid = pos.clone().addScaledVector(d, segLen / 2);
    _v.set(1, 1, 1);
    _m4.compose(mid, qFromDir(d), _v);
    geo.applyMatrix4(_m4);
    B.solid.push(geo);
    pos.addScaledVector(d, segLen);
    radius = rNext;
    segLen *= lenTaper;
    d.x += (Math.random() - 0.5) * wobble;
    d.y += (Math.random() - 0.5) * wobble * 0.35;
    d.z += (Math.random() - 0.5) * wobble;
    d.normalize();
    d.y = Math.min(Math.max(d.y, minY), 0.99);
    d.normalize();
    nodes.push({ pos: pos.clone(), dir: d.clone(), t: (i + 1) / segs });
  }
  return nodes;
}

function addLeafPair(B, geo, node, droopBase, scale) {
  let a = new THREE.Vector3(1, 0, 0);
  if (Math.abs(node.dir.dot(a)) > 0.9) a.set(0, 0, 1);
  const p1 = new THREE.Vector3().crossVectors(node.dir, a).normalize();
  const p2 = new THREE.Vector3().crossVectors(node.dir, p1).normalize();
  const perp = Math.random() > 0.5 ? p1 : p2;
  for (const side of [1, -1]) {
    const out = perp.clone().multiplyScalar(side);
    out.y += 0.25;
    out.normalize();
    const droop = droopBase + (Math.random() - 0.5) * 0.25;
    const s = scale * (0.85 + Math.random() * 0.3);
    put(B.foliage, geo, node.pos, leafQuat(out, droop, (Math.random() - 0.5) * 0.6), s, 0.9 + Math.random() * 0.22);
  }
}

/* ------------------------------------------------------------------ */
/* flowers & fruit                                                     */
/* ------------------------------------------------------------------ */

function addSpike(B, pos, dir, spec) {
  const L = 0.13;
  const calyx = nonIndexed(new THREE.CylinderGeometry(0.0035, 0.006, L, 5));
  colorize(calyx, spec.flower.accent);
  _v.set(1, 1, 1);
  _m4.compose(pos.clone().addScaledVector(dir, L / 2), qFromDir(dir), _v);
  calyx.applyMatrix4(_m4);
  B.solid.push(calyx);
  let a = new THREE.Vector3(1, 0, 0);
  if (Math.abs(dir.dot(a)) > 0.9) a.set(0, 0, 1);
  const p1 = new THREE.Vector3().crossVectors(dir, a).normalize();
  const p2 = new THREE.Vector3().crossVectors(dir, p1).normalize();
  for (let w = 0; w < 5; w++) {
    const t = w / 4;
    const c = pos.clone().addScaledVector(dir, 0.015 + t * L * 0.92);
    const ringR = 0.014 * (1 - t * 0.4);
    for (let p = 0; p < 4; p++) {
      const ang = (p / 4) * Math.PI * 2 + w * 0.6;
      ball(
        B.solid,
        c.clone().addScaledVector(p1, Math.cos(ang) * ringR).addScaledVector(p2, Math.sin(ang) * ringR),
        0.0065,
        spec.flower.color,
      );
    }
  }
}

function addDaisy(B, pos, spec, big = false) {
  const r = big ? 0.042 : 0.02;
  const petals = big ? 11 : 6;
  const petalGeo = PETAL.clone();
  colorize(petalGeo, spec.flower.color, spec.flower.color, 0.14);
  for (let i = 0; i < petals; i++) {
    const ang = (i / petals) * Math.PI * 2;
    const out = new THREE.Vector3(Math.cos(ang), 0.35, Math.sin(ang)).normalize();
    const q = leafQuat(out, -1.25, 0);
    put(B.foliage, petalGeo, pos.clone().addScaledVector(out, r * 0.35), q, r, 0.95 + Math.random() * 0.1);
  }
  ball(B.solid, pos.clone().add(new THREE.Vector3(0, r * 0.18, 0)), r * 0.32, spec.flower.accent);
}

function addCluster(B, pos, spec, n = 7, spread = 0.03, r = 0.009) {
  for (let i = 0; i < n; i++) {
    ball(
      B.solid,
      pos.clone().add(new THREE.Vector3(
        (Math.random() - 0.5) * spread * 2,
        Math.random() * spread,
        (Math.random() - 0.5) * spread * 2,
      )),
      r * (0.8 + Math.random() * 0.4),
      spec.flower.color,
    );
  }
}

function addUmbel(B, pos, spec) {
  for (let s = 0; s < 7; s++) {
    const ang = (s / 7) * Math.PI * 2;
    const tip = pos.clone().add(new THREE.Vector3(Math.cos(ang) * 0.045, 0.03, Math.sin(ang) * 0.045));
    const stalk = nonIndexed(new THREE.CylinderGeometry(0.0012, 0.0016, 0.055, 3));
    colorize(stalk, spec.stem.green);
    _v.set(1, 1, 1);
    _m4.compose(pos.clone().lerp(tip, 0.5), qFromDir(tip.clone().sub(pos).normalize()), _v);
    stalk.applyMatrix4(_m4);
    B.solid.push(stalk);
    addCluster(B, tip, spec, 5, 0.012, 0.005);
  }
}

// bract cone (turmeric / ginger inflorescence)
function addCone(B, pos, spec) {
  const H = 0.14;
  const ca = new THREE.Color(spec.flower.color);
  const cb = new THREE.Color(spec.flower.accent);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const r = 0.032 * (1 - t * 0.45);
    const g = SPHERE.clone();
    const hex = "#" + ca.clone().lerp(cb, Math.pow(t, 1.4)).getHexString();
    colorize(g, hex, hex, 0.1);
    _m4.makeScale(r, r * 0.55, r).setPosition(pos.x, pos.y + t * H, pos.z);
    g.applyMatrix4(_m4);
    B.solid.push(g);
  }
}

// aloe bloom spike — tubular orange bells up a tall stalk
function addBells(B, base, spec, h = 0.7) {
  const stalk = nonIndexed(new THREE.CylinderGeometry(0.008, 0.014, h, 5));
  colorize(stalk, "#5c7a3e", "#7a9a52");
  stalk.translate(base.x, base.y + h / 2, base.z);
  B.solid.push(stalk);
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const ang = t * Math.PI * 5;
    const p = new THREE.Vector3(
      base.x + Math.cos(ang) * 0.02,
      base.y + h * 0.55 + t * h * 0.42,
      base.z + Math.sin(ang) * 0.02,
    );
    const g = SPHERE.clone();
    const hex = t > 0.65 ? spec.flower.accent : spec.flower.color;
    colorize(g, hex, hex, 0.12);
    _m4.makeScale(0.008, 0.017, 0.008).setPosition(p);
    g.applyMatrix4(_m4);
    B.solid.push(g);
  }
}

// hanging spike of green drupes (black pepper)
function addDrupes(B, pos, spec) {
  for (let i = 0; i < 7; i++) {
    ball(B.solid, pos.clone().add(new THREE.Vector3(0, -i * 0.016, 0)), 0.008, i % 2 ? spec.flower.color : spec.flower.accent);
  }
}

/* ------------------------------------------------------------------ */
/* habit builders                                                      */
/* ------------------------------------------------------------------ */

function habitHerb(spec, B) {
  const e = spec.extra || {};
  const leaf = e.pinnate ? makeFrondGeo(spec.leaf, e.pinnate) : makeLeafGeo(spec.leaf);
  const H = 1.0;
  const segs = 11;

  if (e.rosette) {
    // basal rosette of larger leaves (arnica / jatamansi)
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.3;
      const out = new THREE.Vector3(Math.cos(ang), 0.5, Math.sin(ang)).normalize();
      put(B.foliage, leaf, new THREE.Vector3(0, 0.03, 0), leafQuat(out, -0.85 - Math.random() * 0.3, 0), 1.25, 0.9 + Math.random() * 0.2);
    }
  }

  const buildFloweringStem = (origin, dir, nSegs, r0) => {
    const nodes = addStem(B, {
      start: origin, dir, segs: nSegs, len0: H / segs, r0,
      colA: spec.stem.woody, colB: spec.stem.green, woody: 3, minY: 0.55,
    });
    nodes.forEach((node, i) => {
      if (i < 1 || i === nodes.length - 1) return;
      const tier = 1.15 - node.t * 0.55;
      addLeafPair(B, leaf, node, -0.35 + node.t * 0.95, tier);
    });
    const tip = nodes[nodes.length - 1];
    const k = spec.flower.kind;
    if (k === "spike") addSpike(B, tip.pos, tip.dir, spec);
    else if (k === "daisy") addDaisy(B, tip.pos, spec, e.bigDaisy);
    else if (k === "cluster") addCluster(B, tip.pos, spec, 8, 0.035, 0.011);
    else if (k === "umbel") addUmbel(B, tip.pos, spec);
  };

  if (e.stalks) {
    // rosette herbs send up bare flowering stalks
    for (let i = 0; i < e.stalks; i++) {
      const ang = Math.random() * Math.PI * 2;
      const origin = new THREE.Vector3(Math.cos(ang) * 0.05, 0.02, Math.sin(ang) * 0.05);
      const nodes = addStem(B, {
        start: origin, dir: new THREE.Vector3(Math.cos(ang) * 0.2, 1, Math.sin(ang) * 0.2).normalize(),
        segs: 5, len0: 0.11, r0: 0.004, colA: spec.stem.green, colB: spec.stem.green, minY: 0.75, wobble: 0.14,
      });
      const tip = nodes[nodes.length - 1];
      if (spec.flower.kind === "daisy") addDaisy(B, tip.pos, spec, e.bigDaisy);
      else addCluster(B, tip.pos, spec, 9, 0.025, 0.008);
    }
  }

  buildFloweringStem(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), segs, 0.011);
  const nBranch = e.branches ?? 5;
  for (let i = 0; i < nBranch; i++) {
    const t = 0.15 + (i / nBranch) * 0.55;
    const ang = (i / nBranch) * Math.PI * 2 + Math.random() * 0.7;
    buildFloweringStem(
      new THREE.Vector3(0, t * H * 0.75, 0),
      new THREE.Vector3(Math.cos(ang), 0.65 + Math.random() * 0.25, Math.sin(ang)).normalize(),
      7 + (i % 3), 0.006,
    );
  }
}

function habitSapling(spec, B) {
  const e = spec.extra || {};
  const leaf = e.pinnate ? makeFrondGeo(spec.leaf, e.pinnate) : makeLeafGeo(spec.leaf);
  // trunk
  const trunkNodes = addStem(B, {
    start: new THREE.Vector3(0, 0, 0), dir: new THREE.Vector3(0.03, 1, 0.02).normalize(),
    segs: 4, len0: 0.34, lenTaper: 0.96, r0: 0.055, rTaper: 0.88,
    wobble: 0.1, minY: 0.9, colA: spec.stem.woody, colB: spec.stem.woody, woody: 4,
  });
  const crownBase = trunkNodes[trunkNodes.length - 1].pos;
  // main branches
  const nB = 6;
  for (let i = 0; i < nB; i++) {
    const ang = (i / nB) * Math.PI * 2 + Math.random() * 0.5;
    const elev = 0.42 + Math.random() * 0.3 + (i === 0 ? 0.35 : 0); // one leader
    const dir = new THREE.Vector3(Math.cos(ang), elev, Math.sin(ang)).normalize();
    const start = crownBase.clone().add(new THREE.Vector3(0, -0.12 + Math.random() * 0.2, 0));
    const nodes = addStem(B, {
      start, dir, segs: 6, len0: 0.24, lenTaper: 0.92, r0: 0.022, rTaper: 0.84,
      wobble: 0.24, minY: 0.15, colA: spec.stem.woody, colB: spec.stem.woody, woody: 3,
    });
    // foliage along the outer 2/3 of every branch + a tip tuft
    nodes.forEach((node, j) => {
      if (j < 2) return;
      addLeafPair(B, leaf, node, -0.55, 1.0);
      if (j === nodes.length - 1) {
        for (let k = 0; k < 5; k++) {
          const out = new THREE.Vector3(Math.random() - 0.5, 0.45 + Math.random() * 0.4, Math.random() - 0.5).normalize();
          put(B.foliage, leaf, node.pos, leafQuat(out, -0.5 - Math.random() * 0.4, Math.random() * 6.28), 0.9 + Math.random() * 0.25, 0.9 + Math.random() * 0.2);
        }
        // fruit or blossom at some branch tips
        const f = e.fruit;
        if (f && i % 2 === 0) {
          for (let k = 0; k < Math.ceil(f.n / 3); k++) {
            ball(B.solid, node.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.1, -0.05 - Math.random() * 0.06, (Math.random() - 0.5) * 0.1)), f.r, spec.flower.color);
          }
        } else if (spec.flower.kind === "cluster" && i % 2 === 1) {
          addCluster(B, node.pos, spec, 8, 0.03, 0.007);
        }
      }
    });
    // one sub-branch per main branch for a fuller crown
    const midNode = nodes[2];
    const subDir = new THREE.Vector3(Math.cos(ang + 0.9), 0.55, Math.sin(ang + 0.9)).normalize();
    const sub = addStem(B, {
      start: midNode.pos, dir: subDir, segs: 4, len0: 0.18, r0: 0.011, rTaper: 0.82,
      wobble: 0.26, minY: 0.1, colA: spec.stem.woody, colB: spec.stem.woody, woody: 1,
    });
    sub.forEach((node, j) => {
      if (j < 1) return;
      addLeafPair(B, leaf, node, -0.55, 0.85);
    });
  }
}

function habitRosette(spec, B) {
  const blade = makeSucculentGeo(spec.leaf);
  const whorls = [
    { n: 5, tilt: 0.22, s: 0.55, r: 0.02 },
    { n: 8, tilt: 0.52, s: 0.82, r: 0.05 },
    { n: 10, tilt: 0.88, s: 1.0, r: 0.085 },
  ];
  for (const w of whorls) {
    for (let i = 0; i < w.n; i++) {
      const ang = (i / w.n) * Math.PI * 2 + w.tilt * 2.4;
      const out = new THREE.Vector3(Math.cos(ang) * Math.sin(w.tilt), Math.cos(w.tilt), Math.sin(ang) * Math.sin(w.tilt)).normalize();
      put(
        B.foliage, blade,
        new THREE.Vector3(Math.cos(ang) * w.r, 0.03, Math.sin(ang) * w.r),
        leafQuat(out, 0, (Math.random() - 0.5) * 0.25),
        w.s * (0.9 + Math.random() * 0.2),
        0.92 + Math.random() * 0.16,
      );
    }
  }
  if (spec.flower.kind === "bells") addBells(B, new THREE.Vector3(0.02, 0.05, 0.01), spec);
}

function habitFan(spec, B) {
  const e = spec.extra || {};
  const blade = makeLeafGeo({ ...spec.leaf, seg: 14 });
  const nBlades = e.blades ?? 9;
  const upright = e.upright ?? 0.68; // how vertical the blades stand
  // short pseudostem
  const stemH = 0.16;
  const pseudo = nonIndexed(new THREE.CylinderGeometry(0.02, 0.035, stemH, 6));
  colorize(pseudo, spec.stem.woody, spec.stem.green);
  pseudo.translate(0, stemH / 2, 0);
  B.solid.push(pseudo);
  for (let i = 0; i < nBlades; i++) {
    const ang = (i / nBlades) * Math.PI * 2 + Math.random() * 0.4;
    const lean = (1 - upright) * (0.5 + Math.random() * 0.5);
    const out = new THREE.Vector3(Math.cos(ang) * lean, 1 - lean * 0.5, Math.sin(ang) * lean).normalize();
    put(
      B.foliage, blade,
      new THREE.Vector3(Math.cos(ang) * 0.03, stemH * 0.8, Math.sin(ang) * 0.03),
      leafQuat(out, -0.1 - Math.random() * 0.15, (Math.random() - 0.5) * 0.4),
      0.85 + Math.random() * 0.3,
      0.9 + Math.random() * 0.2,
    );
  }
  if (spec.flower.kind === "cone") {
    const stalkH = 0.34;
    const stalk = nonIndexed(new THREE.CylinderGeometry(0.007, 0.011, stalkH, 5));
    colorize(stalk, spec.stem.green);
    stalk.translate(0.05, stalkH / 2 + 0.05, 0.03);
    B.solid.push(stalk);
    addCone(B, new THREE.Vector3(0.05, stalkH + 0.05, 0.03), spec);
  } else if (e.basalFlowers) {
    for (let i = 0; i < 4; i++) {
      const ang = Math.random() * Math.PI * 2;
      addDaisy(B, new THREE.Vector3(Math.cos(ang) * 0.16, 0.05, Math.sin(ang) * 0.16), spec);
    }
  }
}

function habitGrass(spec, B) {
  const e = spec.extra || {};
  const blade = makeLeafGeo({ ...spec.leaf, seg: 10, fold: 0.05 });
  const n = e.blades ?? 50;
  // clumped base
  const base = nonIndexed(new THREE.CylinderGeometry(0.09, 0.12, 0.07, 8));
  colorize(base, spec.stem.woody, spec.stem.green);
  base.translate(0, 0.035, 0);
  B.solid.push(base);
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rr = Math.random() * 0.08;
    const lean = 0.15 + Math.random() * 0.4;
    const out = new THREE.Vector3(Math.cos(ang) * lean, 1, Math.sin(ang) * lean).normalize();
    put(
      B.foliage, blade,
      new THREE.Vector3(Math.cos(ang) * rr, 0.05, Math.sin(ang) * rr),
      leafQuat(out, -0.05 - Math.random() * 0.12, 0),
      0.7 + Math.random() * 0.5,
      0.88 + Math.random() * 0.24,
    );
  }
  if (spec.flower.kind === "umbel" && e.stalks) {
    for (let i = 0; i < e.stalks; i++) {
      const ang = Math.random() * Math.PI * 2;
      const origin = new THREE.Vector3(Math.cos(ang) * 0.04, 0.04, Math.sin(ang) * 0.04);
      const nodes = addStem(B, {
        start: origin, dir: new THREE.Vector3(Math.cos(ang) * 0.15, 1, Math.sin(ang) * 0.15).normalize(),
        segs: 5, len0: 0.22, r0: 0.004, colA: spec.stem.green, colB: spec.stem.green, minY: 0.8, wobble: 0.1,
      });
      addUmbel(B, nodes[nodes.length - 1].pos, spec);
    }
  }
}

function habitClimber(spec, B) {
  const e = spec.extra || {};
  const poleH = 2.2;
  // weathered wooden training post — pepper vines climb these in the field
  const pole = nonIndexed(new THREE.CylinderGeometry(0.038, 0.05, poleH, 7));
  colorize(pole, "#4a3524", "#6a4f38", 0.16);
  pole.translate(0, poleH / 2, 0);
  B.solid.push(pole);

  let leaf;
  if (e.needles) {
    // shatavari — feathery needle tufts, prebaked
    const needle = makeLeafGeo({ ...spec.leaf, seg: 4 });
    const parts = [];
    for (let i = 0; i < 8; i++) {
      const g = needle.clone();
      const out = new THREE.Vector3(Math.random() - 0.5, 0.3 + Math.random() * 0.6, Math.random() - 0.5).normalize();
      _v.set(1, 1, 1);
      _m4.compose(new THREE.Vector3(0, 0, 0), leafQuat(out, -0.3, 0), _v);
      g.applyMatrix4(_m4);
      parts.push(g);
    }
    leaf = mergeGeometries(parts, false);
  } else if (e.pinnate) {
    leaf = makeFrondGeo(spec.leaf, e.pinnate);
  } else {
    leaf = makeLeafGeo(spec.leaf);
  }

  const turns = e.turns ?? 3.2;
  const R = 0.075;
  const nSeg = 30;
  let prev = new THREE.Vector3(R, 0.03, 0);
  for (let i = 1; i <= nSeg; i++) {
    const t = i / nSeg;
    const ang = t * turns * Math.PI * 2;
    const cur = new THREE.Vector3(Math.cos(ang) * R, 0.03 + t * (poleH - 0.25), Math.sin(ang) * R);
    const seg = cur.clone().sub(prev);
    const L = seg.length();
    const dir = seg.normalize();
    const geo = nonIndexed(new THREE.CylinderGeometry(0.008, 0.011, L, 5));
    colorize(geo, t < 0.25 ? spec.stem.woody : spec.stem.green, spec.stem.green, 0.1);
    _v.set(1, 1, 1);
    _m4.compose(prev.clone().addScaledVector(dir, L / 2), qFromDir(dir), _v);
    geo.applyMatrix4(_m4);
    B.solid.push(geo);

    if (i > 2 && i % (e.needles ? 2 : 1) === 0) {
      const out = new THREE.Vector3(Math.cos(ang), -0.15 + Math.random() * 0.35, Math.sin(ang)).normalize();
      const nWhorl = e.whorled ? 3 : 1;
      for (let w = 0; w < nWhorl; w++) {
        const wAng = ang + w * (Math.PI * 2 / 3);
        const wOut = new THREE.Vector3(Math.cos(wAng), out.y, Math.sin(wAng)).normalize();
        put(
          B.foliage, leaf,
          cur.clone().addScaledVector(wOut, 0.02),
          leafQuat(wOut, -0.7 - Math.random() * 0.35, (Math.random() - 0.5) * 0.5),
          0.85 + Math.random() * 0.3,
          0.9 + Math.random() * 0.2,
        );
      }
      // flowers / fruit along the vine
      if (t > 0.3 && Math.random() < 0.42) {
        const fp = cur.clone().addScaledVector(out, 0.06);
        const k = spec.flower.kind;
        if (k === "drupe") addDrupes(B, fp, spec);
        else if (k === "daisy") addDaisy(B, fp, spec, e.showy);
        else if (k === "cluster") addCluster(B, fp, spec, 5, 0.018, 0.006);
      }
    }
    prev = cur;
  }
  // a few loose questing shoots off the top
  for (let i = 0; i < 3; i++) {
    const ang = Math.random() * Math.PI * 2;
    addStem(B, {
      start: new THREE.Vector3(Math.cos(ang) * R, poleH - 0.2, Math.sin(ang) * R),
      dir: new THREE.Vector3(Math.cos(ang), 0.6, Math.sin(ang)).normalize(),
      segs: 4, len0: 0.12, r0: 0.005, colA: spec.stem.green, colB: spec.stem.green, minY: -0.2, wobble: 0.5,
    });
  }
}

function habitCreeper(spec, B) {
  const e = spec.extra || {};
  const leaf = e.pinnate ? makeFrondGeo(spec.leaf, e.pinnate) : makeLeafGeo(spec.leaf);
  const runners = e.runners ?? 11;
  for (let i = 0; i < runners; i++) {
    const ang = (i / runners) * Math.PI * 2 + Math.random() * 0.4;
    const dir = new THREE.Vector3(Math.cos(ang), 0.12, Math.sin(ang)).normalize();
    const nodes = addStem(B, {
      start: new THREE.Vector3(Math.cos(ang) * 0.05, 0.03, Math.sin(ang) * 0.05),
      dir, segs: 7, len0: 0.13, lenTaper: 0.96, r0: 0.006, rTaper: 0.88,
      wobble: 0.3, minY: -0.06, colA: spec.stem.woody, colB: spec.stem.green, woody: 2,
    });
    nodes.forEach((node, j) => {
      if (node.pos.y < 0.015) node.pos.y = 0.015;
      const out = new THREE.Vector3(Math.cos(ang + j), 0.85, Math.sin(ang + j)).normalize();
      put(B.foliage, leaf, node.pos.clone().add(new THREE.Vector3(0, 0.012, 0)), leafQuat(out, -1.05 - Math.random() * 0.25, Math.random() * 6.28), 0.9 + Math.random() * 0.3, 0.9 + Math.random() * 0.2);
      if (j >= nodes.length - 2 || Math.random() < 0.25) {
        const fp = node.pos.clone().add(new THREE.Vector3(0, 0.045, 0));
        if (spec.flower.kind === "daisy") addDaisy(B, fp, spec);
        else if (spec.flower.kind === "cluster") addCluster(B, fp, spec, 5, 0.014, 0.006);
      }
    });
  }
}

const HABITS = {
  herb: habitHerb,
  sapling: habitSapling,
  rosette: habitRosette,
  fan: habitFan,
  grass: habitGrass,
  climber: habitClimber,
  creeper: habitCreeper,
};

/* ------------------------------------------------------------------ */
/* plant assembly                                                      */
/* ------------------------------------------------------------------ */

function addMound(B, habit) {
  const r = habit === "sapling" ? 0.8 : habit === "creeper" ? 0.95 : habit === "fan" ? 0.6 : 0.55;
  const m = nonIndexed(new THREE.CylinderGeometry(r * 0.82, r, 0.16, 14));
  colorize(m, "#2e2013", "#4a3320", 0.3);
  m.translate(0, 0.06, 0);
  B.solid.push(m);
  // pale kerb stones ringing the mound — each specimen reads as a kept,
  // curated exhibit instead of a stray weed
  const n = 11;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + Math.random() * 0.25;
    const s = r * (0.14 + Math.random() * 0.07);
    const g = SPHERE.clone();
    colorize(g, Math.random() > 0.5 ? "#aaa295" : "#948c80", "#c2bab0", 0.14);
    _m4.makeScale(s, s * 0.62, s * 0.85).setPosition(
      Math.cos(ang) * r * 1.12, 0.05, Math.sin(ang) * r * 1.12,
    );
    g.applyMatrix4(_m4);
    B.solid.push(g);
  }
}

export function buildPlant(spec) {
  const B = { foliage: [], solid: [] };
  addMound(B, spec.habit);
  (HABITS[spec.habit] || habitHerb)(spec, B);

  const group = new THREE.Group();
  if (B.solid.length) {
    const mesh = new THREE.Mesh(mergeGeometries(B.solid, false), SOLID_MAT);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  if (B.foliage.length) {
    const mesh = new THREE.Mesh(mergeGeometries(B.foliage, false), FOLIAGE_MAT);
    mesh.castShadow = true;
    group.add(mesh);
  }
  return group;
}

/* ------------------------------------------------------------------ */
/* placement — soil only, never on the stone                           */
/* ------------------------------------------------------------------ */

// cfg = {
//   rings: { inner, mid, outer },   bed-ring radii
//   bridges, causewayHalf,          stone causeways to stay clear of
// }
// big, unmissable specimens — herbs stand chest-high, saplings are real trees
const HABIT_SCALE = {
  sapling: 1.75, climber: 1.9, fan: 2.1, herb: 2.3,
  grass: 1.9, rosette: 2.4, creeper: 2.2,
};

export function placePlants(cfg) {
  const records = [];
  const groups = { mid: [], outer: [] };
  for (const p of PLANTS) (groups[p.ring] || groups.outer).push(p);

  const place = (spec, x, z, y = 0.02) => {
    const g = buildPlant(spec);
    g.position.set(x, y, z);
    g.rotation.y = Math.random() * Math.PI * 2;
    g.scale.setScalar(spec.size * (HABIT_SCALE[spec.habit] ?? 1.4) * (0.95 + Math.random() * 0.1));
    // gentle whole-plant wind sway, animated in the main loop
    g.userData.swayPhase = Math.random() * Math.PI * 2;
    g.userData.swayAmt =
      spec.habit === "grass" ? 0.028 :
      spec.habit === "rosette" ? 0.005 :
      spec.habit === "sapling" ? 0.008 : 0.016;
    records.push({ group: g, data: spec, position: new THREE.Vector3(x, 0, z) });
  };

  // Laid out exactly like the garden map: the banyan court stays open, eight
  // specimens sit on the mid bed — two per diagonal quadrant, clear of the
  // causeways — and the remaining twenty-two circle the outer bed evenly,
  // breaking only where the causeways cross it.

  // mid bed: dots at 22.5°, 67.5°, 112.5°, … (two per quadrant)
  groups.mid.forEach((spec, i) => {
    const a = Math.PI / 8 + i * (Math.PI / 4) + (Math.random() - 0.5) * 0.05;
    const rr = cfg.rings.mid + (Math.random() - 0.5) * 5;
    place(spec, Math.cos(a) * rr, Math.sin(a) * rr);
  });

  // outer bed: an even circle of dots with a gap at each causeway
  const nArcs = cfg.bridges.length;
  const gap = (cfg.causewayHalf + 3) / cfg.rings.outer; // causeway clearance, radians
  const span = (Math.PI * 2) / nArcs - gap * 2;
  const nOut = groups.outer.length;
  let idx = 0;
  cfg.bridges.forEach((b, k) => {
    const n = Math.floor(nOut / nArcs) + (k < nOut % nArcs ? 1 : 0);
    for (let j = 0; j < n; j++, idx++) {
      const a = b + gap + ((j + 0.5) / n) * span + (Math.random() - 0.5) * 0.02;
      const rr = cfg.rings.outer + (Math.random() - 0.5) * 6;
      place(groups.outer[idx], Math.cos(a) * rr, Math.sin(a) * rr);
    }
  });

  return records;
}
