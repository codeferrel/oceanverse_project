// =====================================================================
// Multimedia Engine - Eksplorasi Laut: Zona Reef (Prototype M3)
//
// Satu-satunya animasi: IKAN BERENANG
//   - ikan berenang otomatis dan terus berulang (memilih tujuan acak baru)
//   - lintasan melengkung (kurva Bezier)            -> prinsip ARCS
//   - mempercepat & memperlambat secara halus        -> SLOW IN & SLOW OUT
//   - sedikit melambat & condong sebelum berbelok    -> ANTICIPATION
//   - ekor dikibaskan sesuai kecepatan renang        -> TIMING
// Interaksi: klik ikan -> callback onSelect(id) -> panel informasi.
// Lingkungan (pasir, batu, karang, rumput laut, anemon) statis tanpa animasi.
// =====================================================================
import { THREE, buildFish, decorBrainCoral, decorAnemone, seaweed, rock, branchCoral } from './models.js';
import { REEF, FISH } from '../data/biota.js';
import { damp, dampAngle, quadBezier, rand, clamp } from './animation.js';

const FLOOR_Y = -3;
const BOUNDS = { x: 6.5, z: 4.0, yMin: -1.9, yMax: 2.0 };   // area renang ikan
const ANEMONE_POS = [0.6, FLOOR_Y, -1.8];

// ----------------------------------------------------------------- IKAN BERENANG
class Swimmer {
  constructor(data, built, bounds) {
    this.data = data;
    this.group = built.group;
    this.parts = built.parts;
    this.bounds = bounds;
    this.cx = bounds.cx || 0;
    this.cz = bounds.cz || 0;
    this.pos = new THREE.Vector3(
      this.cx + rand(-bounds.x, bounds.x) * 0.7,
      rand(bounds.yMin, bounds.yMax),
      this.cz + rand(-bounds.z, bounds.z) * 0.7
    );
    this.group.position.copy(this.pos);
    this.group.rotation.order = 'YXZ';
    this.yaw = rand(0, Math.PI * 2);
    this.pitch = 0;
    this.roll = 0;
    this.speedCur = data.speed;
    this.tailPhase = rand(0, 6);
    this.antic = 0;
    this.turnSign = 0;
    this.p0 = new THREE.Vector3(); this.p1 = new THREE.Vector3(); this.p2 = new THREE.Vector3();
    this.tmp = new THREE.Vector3(); this.tan = new THREE.Vector3();
    this.newSegment(true);
  }

  // Titik tujuan acak di dalam area renang
  randomTarget() {
    const b = this.bounds;
    for (let k = 0; k < 8; k++) {
      this.tmp.set(this.cx + rand(-b.x, b.x), rand(b.yMin, b.yMax), this.cz + rand(-b.z, b.z));
      if (this.tmp.distanceTo(this.pos) > Math.min(3, b.x)) break;
    }
    return this.tmp.clone();
  }

  // Lintasan baru: Bezier dari posisi sekarang ke tujuan, titik kontrol digeser ke samping (ARCS)
  newSegment(first = false) {
    this.p0.copy(this.pos);
    this.p2.copy(this.randomTarget());
    const mid = this.p0.clone().lerp(this.p2, 0.5);
    const dir = this.p2.clone().sub(this.p0);
    const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize().multiplyScalar(rand(1, 2.6) * (Math.random() < 0.5 ? -1 : 1));
    this.p1.copy(mid.add(side));
    this.p1.y += rand(-0.6, 0.6);
    this.segLen = this.p0.distanceTo(this.p1) + this.p1.distanceTo(this.p2);
    this.t = 0;

    // ANTICIPATION: jika belokan tajam, ikan ancang-ancang dulu
    const toCtrl = this.p1.clone().sub(this.p0);
    let d = ((Math.atan2(toCtrl.x, toCtrl.z) - this.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    this.turnSign = Math.sign(d);
    this.antic = !first && Math.abs(d) > 0.45 ? 0.42 : 0;
  }

  update(dt, time, motion) {
    const sp = this.data.speed * motion;

    if (this.antic > 0) {
      // ancang-ancang: melambat dan condong berlawanan arah belokan
      this.antic -= dt;
      this.speedCur = damp(this.speedCur, sp * 0.3, 6, dt);
      this.roll = damp(this.roll, -this.turnSign * 0.38, 10, dt);
    } else {
      // berenang mengikuti kurva dengan kecepatan yang berubah halus
      this.speedCur = damp(this.speedCur, sp, 2.2, dt);
      this.t = Math.min(1, this.t + (this.speedCur * dt) / Math.max(0.001, this.segLen));
      quadBezier(this.p0, this.p1, this.p2, this.t, this.pos);

      // arah hadap = arah tangen kurva
      const u = 1 - this.t;
      this.tan.set(
        2 * u * (this.p1.x - this.p0.x) + 2 * this.t * (this.p2.x - this.p1.x),
        2 * u * (this.p1.y - this.p0.y) + 2 * this.t * (this.p2.y - this.p1.y),
        2 * u * (this.p1.z - this.p0.z) + 2 * this.t * (this.p2.z - this.p1.z)
      );
      this.yaw = dampAngle(this.yaw, Math.atan2(this.tan.x, this.tan.z), 3.2, dt);
      const horiz = Math.hypot(this.tan.x, this.tan.z);
      this.pitch = damp(this.pitch, clamp(-Math.atan2(this.tan.y, horiz) * 0.7, -0.5, 0.5), 3, dt);
      this.roll = damp(this.roll, this.turnSign * 0.28 * Math.sin(Math.PI * this.t), 4, dt);

      if (this.t >= 1) this.newSegment();   // selesai satu lintasan -> lintasan baru (berulang)
    }

    this.group.position.set(this.pos.x, this.pos.y + Math.sin(time * 1.3 + this.tailPhase) * 0.05, this.pos.z);
    this.group.rotation.set(this.pitch, this.yaw, this.roll);

    // TIMING: frekuensi kibasan ekor mengikuti kecepatan
    this.tailPhase += dt * (5 + this.data.speed * 4) * (0.35 + 0.65 * Math.min(1, this.speedCur / Math.max(0.01, this.data.speed)));
    const amp = 0.32 + 0.12 * (this.speedCur / Math.max(0.01, sp || 1));
    const { body, tail, fins } = this.parts;
    tail.rotation.y = Math.sin(this.tailPhase) * amp * 1.6;
    body.rotation.y = Math.sin(this.tailPhase - 0.9) * amp * 0.18;
    fins.forEach((f, i) => { f.rotation.z = Math.sin(this.tailPhase * 0.7 + i * Math.PI) * 0.35; });
  }
}

// ----------------------------------------------------------------- SCENE REEF
export class ReefExplorer {
  constructor(container, { onSelect } = {}) {
    this.container = container;
    this.onSelect = onSelect;
    this.running = false;
    this.time = 0;
    this.swimmers = [];
    this.selectedId = null;
    this.reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
    this.camera.position.set(0, 1.0, 11.5);          // kamera tetap menghadap terumbu
    this.camera.lookAt(0, -0.6, 0);

    const env = REEF.env;
    this.scene.fog = new THREE.FogExp2(env.fog, env.fogDensity);
    const hemi = new THREE.HemisphereLight(0xbfefff, 0x0b2a3a, env.ambient);
    const sun = new THREE.DirectionalLight(0xffffff, env.light);
    sun.position.set(3, 10, 4);
    this.scene.add(hemi, sun);

    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pickables = [];

    this._buildEnvironment(env);
    this._buildFish();
    this._bindInput();

    this._resizeObs = new ResizeObserver(() => this.resize());
    this._resizeObs.observe(container);
    this.resize();
  }

  // ------------------------------------------------------------ lingkungan statis
  _buildEnvironment(env) {
    // latar air bergradasi (bola besar dengan warna per-vertex)
    const geo = new THREE.SphereGeometry(80, 24, 16);
    const top = new THREE.Color(env.top), bottom = new THREE.Color(env.bottom), c = new THREE.Color();
    const pos = geo.attributes.position, cols = [];
    for (let i = 0; i < pos.count; i++) {
      const k = clamp((pos.getY(i) / 80 + 0.4) / 1.2, 0, 1);
      c.copy(bottom).lerp(top, k);
      cols.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    this.scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })));

    // dasar pasir bergelombang
    const fg = new THREE.PlaneGeometry(50, 36, 40, 28);
    const p = fg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, Math.sin(x * 0.5) * 0.15 + Math.cos(y * 0.7 + x * 0.2) * 0.12);
    }
    fg.computeVertexNormals();
    const floor = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ color: env.floorColor, flatShading: true, roughness: 1 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR_Y - 0.1;
    this.scene.add(floor);

    // batu, karang bercabang, rumput laut
    for (let i = 0; i < 9; i++) {
      const r = rock(rand(0.3, 0.9), 0x6b7480);
      r.position.set(rand(-9, 9), FLOOR_Y, rand(-6, 4));
      this.scene.add(r);
    }
    const colors = [0xff7f7f, 0xffb35c, 0xc77dff, 0xff9ecb, 0x7ee0c3];
    for (let i = 0; i < 9; i++) {
      const cr = branchCoral(colors[i % colors.length]);
      cr.position.set(rand(-7, 7), FLOOR_Y, rand(-5, 0.5));
      cr.scale.setScalar(rand(0.7, 1.3));
      this.scene.add(cr);
    }
    for (let i = 0; i < 14; i++) {
      const w = seaweed(rand(1.4, 3.2), 0x2f8f4e);
      w.position.set(rand(-8, 8), FLOOR_Y, rand(-5.5, 3));
      w.rotation.y = rand(0, Math.PI);
      this.scene.add(w);
    }
    // karang otak & anemon (rumah ikan badut)
    const brain = decorBrainCoral();
    brain.position.set(-3.2, FLOOR_Y, -1.2);
    this.scene.add(brain);
    const anemone = decorAnemone();
    anemone.position.set(...ANEMONE_POS);
    this.scene.add(anemone);
  }

  // ------------------------------------------------------------ ikan
  _buildFish() {
    for (const data of FISH) {
      const built = buildFish(data);
      // ikan badut berenang di sekitar anemon, ikan lain di seluruh terumbu
      const bounds = data.nearAnemone
        ? { x: 1.6, z: 1.6, yMin: FLOOR_Y + 0.9, yMax: FLOOR_Y + 2.4, cx: ANEMONE_POS[0], cz: ANEMONE_POS[2] }
        : BOUNDS;
      this.scene.add(built.group);
      this.swimmers.push(new Swimmer(data, built, bounds));
      this.pickables.push(built.group);
    }
  }

  // ------------------------------------------------------------ klik ikan
  _bindInput() {
    const el = this.renderer.domElement;
    el.addEventListener('click', (e) => {
      const id = this._pick(e);
      if (id) {
        this.select(id);
        this.onSelect?.(id);
      }
    });
    el.addEventListener('pointermove', (e) => {
      el.style.cursor = this._pick(e) ? 'pointer' : 'default';
    });
  }

  _pick(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, true);
    for (const h of hits) if (h.object.userData.biotaId) return h.object.userData.biotaId;
    return null;
  }

  /** Tandai ikan terpilih dengan warna menyala (tanpa animasi tambahan). id = null untuk menghapus tanda. */
  select(id) {
    for (const g of this.pickables) {
      const on = g.userData.biotaId === id;
      g.traverse((o) => {
        if (!o.isMesh || !o.material?.emissive) return;
        if (!o.userData._em) o.userData._em = { c: o.material.emissive.clone(), i: o.material.emissiveIntensity };
        if (on) { o.material.emissive.set(0x2a5560); o.material.emissiveIntensity = 0.9; }
        else { o.material.emissive.copy(o.userData._em.c); o.material.emissiveIntensity = o.userData._em.i; }
      });
    }
    this.selectedId = id;
  }

  // ------------------------------------------------------------ loop animasi
  resize() {
    const w = this.container.clientWidth || 1, h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.getDelta();
    const loop = () => {
      if (!this.running) return;
      this._raf = requestAnimationFrame(loop);
      this.update(Math.min(this.clock.getDelta(), 0.05));
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this._raf);
  }

  update(dt) {
    const motion = this.reduceMotion ? 0.35 : 1;
    this.time += dt * motion;
    for (const s of this.swimmers) s.update(dt, this.time, motion);
  }
}
