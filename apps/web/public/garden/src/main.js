import * as THREE from "three";
import { createWorld } from "./world.js";
import { Controls, EYE } from "./controls.js";
import { UI } from "./ui.js";

const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 6200);

let world, controls, plants;

function boot() {
  // the loading overlay is already visible from index.html.
  // setTimeout (not rAF) so the build still runs if the tab is backgrounded.
  setTimeout(() => {
    world = createWorld(scene, renderer);
    plants = world.plants;
    controls = new Controls(camera, canvas, world.colliders);
    const u = new UI(plants);
    wireUI(u);
    window.__ui = u;
    u.setLoading(100);
    u.hideLoading();
    u.showIntro();
    animate();
  }, 40);
}

function wireUI(u) {
  u.onEnter = () => {
    u.hideIntro();
    controls.lock();
    u.showHud();
  };
  u.onResume = () => {
    u.hidePause();
    controls.lock();
  };
  u.onSelect = (rec) => {
    // stand beside the plant along its own ring (tangential) so we never land
    // in the pond, facing it
    const p = rec.position;
    const r = Math.hypot(p.x, p.z) || 1;
    const tangent = new THREE.Vector3(-p.z / r, 0, p.x / r);
    const stand = p.clone().addScaledVector(tangent, 4.4);
    camera.position.set(stand.x, EYE, stand.z);
    camera.lookAt(p.x, 1.45, p.z);
  };
  controls.onLock = () => u.hidePause();
  controls.onUnlock = () => u.showPause();

  addEventListener("keydown", (e) => {
    if (e.code === "KeyF") u.toggleGuide();
  });
  // click to open the focused specimen's page
  addEventListener("mousedown", () => {
    if (controls.isLocked && focused) {
      window.location.href = "/plants/" + focused.data.slug;
    }
  });
}

let focused = null;
const clock = new THREE.Clock();
const fwd = new THREE.Vector3();
const toPlant = new THREE.Vector3();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const u = window.__ui;

  if (controls) controls.update(dt);

  // water, canopy sway, plant wind, clouds, pollen, butterflies
  if (world) world.update(clock.elapsedTime, dt, camera);

  // proximity + look focus → info card
  if (plants && u) {
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    let best = null;
    let bestScore = Infinity;
    for (const rec of plants) {
      toPlant.subVectors(rec.position, camera.position);
      toPlant.y = 0;
      const dist = toPlant.length();
      if (dist > 9) continue;
      toPlant.normalize();
      const align = fwd.dot(toPlant); // 1 = looking straight at it
      if (align < 0.4) continue;
      const score = dist - align * 3;
      if (score < bestScore) {
        bestScore = score;
        best = rec;
      }
    }
    focused = best;
    if (best) {
      u.showInfo(best);
      u.setFocus(true);
    } else {
      u.hideInfo();
      u.setFocus(false);
    }
    u.updateMinimap(camera.position.x, camera.position.z, Math.atan2(fwd.x, fwd.z));
  }

  renderer.render(scene, camera);
}

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

boot();
