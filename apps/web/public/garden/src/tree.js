// Central banyan/peepal tree: buttressed trunk, spreading canopy of leafy
// blobs + soft billboards, and the banyan's signature aerial roots.
import * as THREE from "three";
import { barkTexture, canopyTexture } from "./textures.js";

export function createTree() {
  const group = new THREE.Group();
  const bark = barkTexture();
  const trunkMat = new THREE.MeshStandardMaterial({ map: bark, color: 0x8a6b4a, roughness: 0.95 });

  // --- root flare + trunk ---
  const flare = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 3.0, 1.6, 12),
    trunkMat,
  );
  flare.position.y = 0.8;
  flare.castShadow = flare.receiveShadow = true;
  group.add(flare);

  const trunkH = 8.5;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.9, trunkH, 12),
    trunkMat,
  );
  trunk.position.y = 1.6 + trunkH / 2;
  trunk.castShadow = trunk.receiveShadow = true;
  group.add(trunk);

  const branchTopY = 1.6 + trunkH;

  // --- main branches ---
  const branchMat = trunkMat;
  const branchDirs = 8;
  const branchTips = [];
  for (let i = 0; i < branchDirs; i++) {
    const a = (i / branchDirs) * Math.PI * 2 + 0.3;
    const len = 8 + Math.random() * 3;
    // flatter spread so the crown reaches out wide, banyan-style
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.95, len, 8), branchMat);
    const dir = new THREE.Vector3(Math.cos(a), 0.62, Math.sin(a)).normalize();
    b.position.set(
      Math.cos(a) * 1.8,
      branchTopY - 0.6 + dir.y * len * 0.5,
      Math.sin(a) * 1.8,
    );
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    b.castShadow = true;
    group.add(b);
    branchTips.push(
      new THREE.Vector3(
        Math.cos(a) * (1.8 + dir.x * len),
        branchTopY - 0.6 + dir.y * len,
        Math.sin(a) * (1.8 + dir.z * len),
      ),
    );
  }

  // --- canopy: leafy blobs (two green tones) ---
  const canopy = new THREE.Group();
  const greenA = new THREE.MeshStandardMaterial({ color: 0x3f8a3f, roughness: 0.85, flatShading: true });
  const greenB = new THREE.MeshStandardMaterial({ color: 0x2f6f34, roughness: 0.85, flatShading: true });
  const canopyY = branchTopY + 1.0;
  const blobGeo = new THREE.IcosahedronGeometry(1, 1);
  // jitter blob vertices for an organic, non-spherical silhouette
  const jittered = blobGeo.clone();
  const pos = jittered.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(
      i,
      pos.getX(i) * (0.8 + Math.random() * 0.4),
      pos.getY(i) * (0.8 + Math.random() * 0.4),
      pos.getZ(i) * (0.8 + Math.random() * 0.4),
    );
  }
  jittered.computeVertexNormals();

  // wide, spreading crown (~13 m radius) built from overlapping blobs
  const blobDefs = [
    [0, 2.6, 0, 8.4],
    [9.5, 0.6, 3.2, 5.4],
    [-9.0, 0.9, -3.8, 5.6],
    [3.4, 0.3, -9.8, 5.2],
    [-3.8, 0.5, 9.6, 5.4],
    [7.0, -0.6, -7.2, 4.6],
    [-7.6, -0.4, 6.4, 4.8],
    [11.5, -0.2, -1.5, 4.0],
    [-11.0, 0.1, 1.8, 4.2],
    [1.5, -0.3, 11.5, 4.0],
    [-1.2, -0.1, -11.2, 4.1],
    [0, 4.2, 0, 5.2],
  ];
  for (const [x, y, z, s] of blobDefs) {
    const m = new THREE.Mesh(jittered, Math.random() > 0.5 ? greenA : greenB);
    m.position.set(x, canopyY + y, z);
    m.scale.set(s, s * 0.62, s);
    m.rotation.y = Math.random() * Math.PI;
    m.castShadow = true;
    canopy.add(m);
  }

  // soft billboard puffs around the silhouette for a fuller edge
  const puffTex = canopyTexture(0x2f6b2f);
  const puffMat = new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, opacity: 0.9 });
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 5 + Math.random() * 8.5;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), puffMat);
    p.position.set(Math.cos(a) * rr, canopyY + (Math.random() - 0.3) * 3.5, Math.sin(a) * rr);
    p.userData.billboard = true;
    canopy.add(p);
  }
  group.add(canopy);

  // --- aerial roots (banyan signature) hanging from branch tips ---
  const rootMat = new THREE.MeshStandardMaterial({ map: bark, color: 0x6a513a, roughness: 1 });
  for (const tip of branchTips) {
    const n = 1 + (Math.random() * 2) | 0;
    for (let k = 0; k < n; k++) {
      const groundY = 0;
      const h = tip.y - groundY;
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, h, 5), rootMat);
      const jx = tip.x + (Math.random() - 0.5) * 1.4;
      const jz = tip.z + (Math.random() - 0.5) * 1.4;
      r.position.set(jx, h / 2, jz);
      r.castShadow = true;
      group.add(r);
    }
  }

  group.userData.canopy = canopy;
  group.userData.trunkRadius = 3.4; // for player collision
  return group;
}
