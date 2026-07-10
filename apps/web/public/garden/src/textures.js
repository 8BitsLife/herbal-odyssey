// Procedural textures drawn on 2D <canvas> → THREE.CanvasTexture.
// Keeps the garden sharp and self-contained (no external image assets).
import * as THREE from "three";

function canvas(size = 512) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c;
}

function noise(ctx, size, count, colors, min, max) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = min + Math.random() * (max - min);
    ctx.fillStyle = colors[(Math.random() * colors.length) | 0];
    ctx.globalAlpha = 0.35 + Math.random() * 0.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function finish(c, repeat = 1) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function grassTexture() {
  const size = 512;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, "#4a8f3d");
  g.addColorStop(1, "#3c7a33");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  noise(ctx, size, 2600, ["#57a046", "#3a7030", "#6bb154", "#2f6428"], 1, 3);
  // short blade streaks for a mowed-lawn feel
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 3 + Math.random() * 6;
    ctx.strokeStyle = Math.random() > 0.5 ? "#6cb653" : "#356e2b";
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 2, y - len);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finish(c, 26);
}

export function soilTexture() {
  const size = 512;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#5b3f28";
  ctx.fillRect(0, 0, size, size);
  noise(ctx, size, 3000, ["#6e4c2f", "#4a3320", "#7a5638", "#3d2a19"], 1, 4);
  // small pebbles
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = ["#8a7a66", "#6a5a48", "#9a8a72"][(Math.random() * 3) | 0];
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 2 + Math.random() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finish(c, 8);
}

export function barkTexture() {
  const size = 512;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#5a4230";
  ctx.fillRect(0, 0, size, size);
  // vertical grain
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * size;
    ctx.strokeStyle = ["#6b4f38", "#463322", "#795b40", "#3a2b1c"][(Math.random() * 4) | 0];
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + (Math.random() - 0.5) * 20, size * 0.4, x + (Math.random() - 0.5) * 20, size * 0.7, x, size);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finish(c, 3);
}

export function stoneTexture() {
  const size = 256;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#8f8a80";
  ctx.fillRect(0, 0, size, size);
  noise(ctx, size, 900, ["#a29c92", "#7a756c", "#b0aaa0", "#6a655c"], 1, 4);
  return finish(c, 1);
}

// A single leaf drawn with alpha for crisp billboard foliage.
export function leafTexture(hex = 0x3f8a3a) {
  const col = "#" + hex.toString(16).padStart(6, "0");
  const size = 128;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  // leaf blade
  const grad = ctx.createLinearGradient(0, -size / 2, 0, size / 2);
  grad.addColorStop(0, shade(col, 0.25));
  grad.addColorStop(1, shade(col, -0.2));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.46);
  ctx.bezierCurveTo(size * 0.42, -size * 0.2, size * 0.3, size * 0.4, 0, size * 0.46);
  ctx.bezierCurveTo(-size * 0.3, size * 0.4, -size * 0.42, -size * 0.2, 0, -size * 0.46);
  ctx.fill();
  // midrib + veins
  ctx.strokeStyle = shade(col, -0.35);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.44);
  ctx.lineTo(0, size * 0.44);
  ctx.stroke();
  ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    const y = (i / 4) * size * 0.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size * 0.22, y + size * 0.12);
    ctx.moveTo(0, y);
    ctx.lineTo(-size * 0.22, y + size * 0.12);
    ctx.stroke();
  }
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// A dense round canopy cluster (soft foliage puff) with alpha.
export function canopyTexture(hex = 0x2f6b2f) {
  const col = "#" + hex.toString(16).padStart(6, "0");
  const size = 256;
  const c = canvas(size);
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = Math.pow(Math.random(), 0.6) * size * 0.46;
    const x = size / 2 + Math.cos(a) * rr;
    const y = size / 2 + Math.sin(a) * rr;
    ctx.fillStyle = shade(col, (Math.random() - 0.4) * 0.5);
    ctx.globalAlpha = 0.5 + Math.random() * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, 4 + Math.random() * 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  r = Math.max(0, Math.min(255, r + amt * 255));
  g = Math.max(0, Math.min(255, g + amt * 255));
  b = Math.max(0, Math.min(255, b + amt * 255));
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
