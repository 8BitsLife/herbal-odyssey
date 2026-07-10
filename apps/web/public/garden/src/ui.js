// DOM overlay: loading, intro, pause, proximity info card, field guide, minimap.
import { SYSTEM_COLOR } from "./data.js";
import { BOUNDARY_R, POND, RING_A, RING_B, BRIDGES } from "./world.js";

const MAP_R = BOUNDARY_R + 6; // world radius the minimap spans

const $ = (id) => document.getElementById(id);

export class UI {
  constructor(plants) {
    this.plants = plants;
    this.onEnter = () => {};
    this.onResume = () => {};
    this.onSelect = () => {};
    this.currentSlug = null;

    $("enterBtn").addEventListener("click", () => this.onEnter());
    $("resumeBtn").addEventListener("click", () => this.onResume());
    $("fgBtn").addEventListener("click", () => this.toggleGuide());
    $("fgCloseBtn").addEventListener("click", () => this.toggleGuide(false));

    this._buildGuide();

    this.mini = $("minimap");
    this.mctx = this.mini.getContext("2d");
  }

  setLoading(pct) {
    $("loadbar-fill").style.width = pct + "%";
    $("loadtext").textContent = `growing the garden — ${pct | 0}%`;
  }
  hideLoading() {
    const el = $("loading");
    el.style.opacity = "0";
    setTimeout(() => (el.style.display = "none"), 700);
  }

  showIntro() {
    $("intro").classList.add("show");
  }
  hideIntro() {
    $("intro").classList.remove("show");
  }
  showHud() {
    $("hud").classList.add("show");
  }
  showPause() {
    $("pause").classList.add("show");
  }
  hidePause() {
    $("pause").classList.remove("show");
  }

  showInfo(rec) {
    if (this.currentSlug === rec.data.slug) return;
    this.currentSlug = rec.data.slug;
    const d = rec.data;
    $("ic-title").textContent = d.name;
    $("ic-skt").textContent = d.botanical;
    const cat = $("ic-cat");
    cat.textContent = d.system;
    cat.style.color = SYSTEM_COLOR[d.system] || "#d8a13a";
    $("infocard").classList.add("show");
  }
  hideInfo() {
    this.currentSlug = null;
    $("infocard").classList.remove("show");
  }
  setFocus(on) {
    $("crosshair").classList.toggle("focus", on);
  }

  toggleGuide(force) {
    const el = $("fieldguide");
    const show = force === undefined ? !el.classList.contains("show") : force;
    el.classList.toggle("show", show);
  }

  _buildGuide() {
    const list = $("fg-list");
    list.innerHTML = "";
    this.plants.forEach((rec, i) => {
      const d = rec.data;
      const row = document.createElement("button");
      row.className = "fg-row";
      const color = SYSTEM_COLOR[d.system] || "#d8a13a";
      row.innerHTML = `
        <span class="fg-dot" style="background:${color}"></span>
        <span class="fg-text">
          <span class="fg-title">${d.name}</span>
          <span class="fg-skt">${String(i + 1).padStart(2, "0")} · ${d.botanical}</span>
        </span>`;
      row.addEventListener("click", () => {
        this.onSelect(rec);
        this.toggleGuide(false);
      });
      list.appendChild(row);
    });
    $("fg-count").textContent = `${this.plants.length} specimens`;
  }

  updateMinimap(px, pz, angle) {
    const ctx = this.mctx;
    const W = this.mini.width;
    const H = this.mini.height;
    const scale = (W / 2 - 5) / MAP_R;
    const cx = W / 2;
    const cy = H / 2;
    ctx.clearRect(0, 0, W, H);
    // pond moat (filled band)
    ctx.strokeStyle = "rgba(70,150,180,0.55)";
    ctx.lineWidth = (POND.outer - POND.inner) * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, ((POND.inner + POND.outer) / 2) * scale, 0, Math.PI * 2);
    ctx.stroke();
    // stone boundary
    ctx.strokeStyle = "rgba(154,147,138,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, BOUNDARY_R * scale, 0, Math.PI * 2);
    ctx.stroke();
    // ring paths
    ctx.strokeStyle = "rgba(205,168,106,0.5)";
    ctx.lineWidth = 1.5;
    for (const rr of [RING_A, RING_B]) {
      ctx.beginPath();
      ctx.arc(cx, cy, rr * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    // radial paths / bridges
    ctx.lineWidth = 2;
    for (const b of BRIDGES) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(b) * RING_B * scale, cy + Math.sin(b) * RING_B * scale);
      ctx.stroke();
    }
    // tree
    ctx.fillStyle = "#7fae5e";
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    // plants
    this.plants.forEach((rec) => {
      const x = cx + rec.position.x * scale;
      const y = cy + rec.position.z * scale;
      ctx.fillStyle = SYSTEM_COLOR[rec.data.system] || "#d8a13a";
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    // player
    const x = cx + px * scale;
    const y = cy + pz * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = "#ece6da";
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.5, 4);
    ctx.lineTo(-3.5, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
