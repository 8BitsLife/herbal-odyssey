// First-person controls: pointer-lock mouse-look + WASD on desktop, on-screen
// joystick + drag-look on touch. Simple collision keeps the player out of the
// tree trunk and inside the garden bounds.
import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

// raised eye line — you meet the taller specimens head-to-head instead of
// looking up from the ground
export const EYE = 2.75;
const WORLD_R = 145; // just inside the stone boundary at r=150

export class Controls {
  constructor(camera, domElement, colliders = []) {
    this.camera = camera;
    this.dom = domElement;
    this.colliders = colliders;
    this.isTouch = matchMedia("(pointer: coarse)").matches;
    this.enabled = false;
    this.keys = {};
    this.velocity = new THREE.Vector3();
    this.move = { x: 0, y: 0 }; // touch joystick vector (-1..1)
    this.onLock = () => {};
    this.onUnlock = () => {};

    camera.position.set(0, EYE, 138);
    camera.lookAt(0, EYE + 3, 0);

    this.plc = new PointerLockControls(camera, document.body);
    this.plc.addEventListener("lock", () => {
      this.enabled = true;
      this.onLock();
    });
    this.plc.addEventListener("unlock", () => {
      this.enabled = false;
      this.onUnlock();
    });

    if (!this.isTouch) this._bindKeyboard();
    else this._bindTouch();
  }

  _bindKeyboard() {
    addEventListener("keydown", (e) => (this.keys[e.code] = true));
    addEventListener("keyup", (e) => (this.keys[e.code] = false));
  }

  _bindTouch() {
    // joystick
    const wrap = document.getElementById("joywrap");
    const knob = document.getElementById("joyknob");
    if (wrap) {
      let id = null;
      const rect = () => wrap.getBoundingClientRect();
      const set = (t) => {
        const r = rect();
        let dx = t.clientX - (r.left + r.width / 2);
        let dy = t.clientY - (r.top + r.height / 2);
        const max = r.width / 2;
        const d = Math.hypot(dx, dy);
        if (d > max) {
          dx *= max / d;
          dy *= max / d;
        }
        knob.style.transform = `translate(${dx}px,${dy}px)`;
        this.move.x = dx / max;
        this.move.y = dy / max;
      };
      wrap.addEventListener("touchstart", (e) => {
        id = e.changedTouches[0].identifier;
        this.enabled = true;
        set(e.changedTouches[0]);
        e.preventDefault();
      });
      wrap.addEventListener("touchmove", (e) => {
        for (const t of e.changedTouches) if (t.identifier === id) set(t);
        e.preventDefault();
      });
      const end = () => {
        id = null;
        this.move.x = this.move.y = 0;
        knob.style.transform = "translate(-50%,-50%)";
      };
      wrap.addEventListener("touchend", end);
      wrap.addEventListener("touchcancel", end);
    }
    // drag look
    const zone = document.getElementById("lookzone");
    const euler = new THREE.Euler(0, 0, 0, "YXZ");
    if (zone) {
      let lastX = 0,
        lastY = 0,
        active = false,
        id = null;
      zone.addEventListener("touchstart", (e) => {
        const t = e.changedTouches[0];
        id = t.identifier;
        lastX = t.clientX;
        lastY = t.clientY;
        active = true;
        this.enabled = true;
      });
      zone.addEventListener("touchmove", (e) => {
        if (!active) return;
        for (const t of e.changedTouches) {
          if (t.identifier !== id) continue;
          const dx = t.clientX - lastX;
          const dy = t.clientY - lastY;
          lastX = t.clientX;
          lastY = t.clientY;
          euler.setFromQuaternion(this.camera.quaternion);
          euler.y -= dx * 0.004;
          euler.x -= dy * 0.004;
          euler.x = Math.max(-1.2, Math.min(1.2, euler.x));
          this.camera.quaternion.setFromEuler(euler);
        }
        e.preventDefault();
      });
      const end = () => (active = false);
      zone.addEventListener("touchend", end);
      zone.addEventListener("touchcancel", end);
    }
  }

  lock() {
    if (this.isTouch) {
      this.enabled = true;
      this.onLock();
    } else {
      this.plc.lock();
    }
  }

  get isLocked() {
    return this.isTouch ? this.enabled : this.plc.isLocked;
  }

  update(dt) {
    if (!this.enabled) return;
    const speed = (this.keys["ShiftLeft"] || this.keys["ShiftRight"] ? 20 : 9) * dt;

    let f = 0,
      s = 0;
    if (!this.isTouch) {
      if (this.keys["KeyW"] || this.keys["ArrowUp"]) f += 1;
      if (this.keys["KeyS"] || this.keys["ArrowDown"]) f -= 1;
      if (this.keys["KeyD"] || this.keys["ArrowRight"]) s += 1;
      if (this.keys["KeyA"] || this.keys["ArrowLeft"]) s -= 1;
    } else {
      f = -this.move.y;
      s = this.move.x;
    }

    if (f === 0 && s === 0) return;

    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    const dir = new THREE.Vector3()
      .addScaledVector(forward, f)
      .addScaledVector(right, s);
    if (dir.lengthSq() > 0) dir.normalize();

    const pos = this.camera.position;
    let nx = pos.x + dir.x * speed;
    let nz = pos.z + dir.z * speed;

    for (const c of this.colliders) {
      if (c.type === "moat") {
        // block the water except where a bridge crosses it
        const r = Math.hypot(nx, nz);
        if (r > c.inner && r < c.outer) {
          const ang = (Math.atan2(nz, nx) + Math.PI * 2) % (Math.PI * 2);
          let onBridge = false;
          for (const b of c.bridges) {
            let d = Math.abs(ang - b);
            d = Math.min(d, Math.PI * 2 - d);
            if (d < c.half) {
              onBridge = true;
              break;
            }
          }
          if (!onBridge) {
            const mid = (c.inner + c.outer) / 2;
            const target = r < mid ? c.inner - 0.4 : c.outer + 0.4;
            const s = target / (r || 1);
            nx *= s;
            nz *= s;
          }
        }
        continue;
      }
      // circle collider (tree trunk)
      const dx = nx - c.center.x;
      const dz = nz - c.center.z;
      const d = Math.hypot(dx, dz);
      const min = c.radius + 0.6;
      if (d < min) {
        nx = c.center.x + (dx / d) * min;
        nz = c.center.z + (dz / d) * min;
      }
    }
    // world bounds
    const rd = Math.hypot(nx, nz);
    if (rd > WORLD_R) {
      nx *= WORLD_R / rd;
      nz *= WORLD_R / rd;
    }

    pos.x = nx;
    pos.z = nz;
    pos.y = EYE;
  }
}
