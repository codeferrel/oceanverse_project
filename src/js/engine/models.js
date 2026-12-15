// =====================================================================
// Data & Assets Layer - Model 3D low-poly prosedural (Prototype M3: Reef)
// Ikan (dapat diklik) + dekorasi Reef statis: karang otak, anemon,
// rumput laut, batu, karang bercabang.
// Semua model dibangun dari primitif Three.js (tanpa file eksternal),
// flatShading untuk gaya low-poly yang ringan dirender.
// Setiap builder mengembalikan { group, parts } -> parts dipakai animator.
// Orientasi: biota menghadap sumbu +Z.
// =====================================================================
import * as THREE from '../../vendor/three/three.module.js';

const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.75, metalness: 0.05, ...extra });

function pivot(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  return g;
}

function tag(group, id) {
  group.traverse((o) => { o.userData.biotaId = id; });
  group.userData.biotaId = id;
  return group;
}

// ------------------------------------------------------------------ IKAN
function fish(b, opts = {}) {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);

  // Badan elips dengan warna perut (vertex color)
  const geo = new THREE.SphereGeometry(1, 10, 7);
  const cTop = new THREE.Color(b.color);
  const cBelly = new THREE.Color(b.belly ?? b.color);
  const pos = geo.attributes.position;
  const colors = [];
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const c = y < -0.15 ? cBelly : cTop;
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const bodyMesh = new THREE.Mesh(geo, mat(0xffffff, { vertexColors: true }));
  const bs = opts.bodyScale || [0.42, 0.6, 1.15];
  bodyMesh.scale.set(...bs);
  body.add(bodyMesh);

  // Belang (ikan badut)
  if (b.stripes) {
    for (const z of [0.55, 0.0, -0.6]) {
      const f = Math.sqrt(Math.max(0.05, 1 - (z / bs[2]) ** 2));
      const s = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6), mat(0xffffff));
      s.scale.set(bs[0] * f * 1.04, bs[1] * f * 1.04, 0.1);
      s.position.z = z;
      body.add(s);
    }
  }

  // Mata
  const eyeMat = mat(0x0b0b10, { roughness: 0.3 });
  const eyeWhite = mat(0xf4f4f4);
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), eyeWhite);
    w.position.set(sx * bs[0] * 0.78, bs[1] * 0.25, bs[2] * 0.62);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), eyeMat);
    p.position.set(sx * 0.05, 0, 0.04);
    w.add(p);
    body.add(w);
  }

  // Ekor (pivot di pangkal -> diayun untuk animasi)
  const tail = pivot(0, 0, -bs[2] * 0.92);
  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.lineTo(-0.55, 0.5);
  tailShape.lineTo(-0.38, 0);
  tailShape.lineTo(-0.55, -0.5);
  tailShape.lineTo(0, 0);
  const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.05, bevelEnabled: false });
  tailGeo.translate(0, 0, -0.025);
  const tailMesh = new THREE.Mesh(tailGeo, mat(b.accent, { side: THREE.DoubleSide }));
  tailMesh.rotation.y = -Math.PI / 2; // bidang ekor vertikal, mengarah ke -Z (belakang)
  tail.add(tailMesh);
  body.add(tail);

  // Sirip punggung
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 4), mat(b.accent));
  dorsal.scale.set(0.25, 1, 1.4);
  dorsal.position.set(0, bs[1] * 0.95, -0.05);
  dorsal.rotation.x = -0.5;
  body.add(dorsal);

  // Sirip dada (pivot)
  const fins = [];
  for (const sx of [-1, 1]) {
    const fp = pivot(sx * bs[0] * 0.85, -bs[1] * 0.25, bs[2] * 0.25);
    const fm = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 4), mat(b.accent));
    fm.scale.set(1, 1, 0.25);
    fm.rotation.set(Math.PI / 2 + 0.5, 0, sx * 0.9);
    fm.position.set(sx * 0.1, 0, -0.15);
    fp.add(fm);
    body.add(fp);
    fins.push(fp);
  }

  g.scale.setScalar(b.scale || 1);
  return { group: tag(g, b.id), parts: { body, tail, fins, kind: 'fish' } };
}

// ------------------------------------------------------------------ KARANG OTAK
function brainCoral(b) {
  const g = new THREE.Group();
  const geo = new THREE.IcosahedronGeometry(1, 3);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize();
    const groove = Math.sin(n.x * 9 + Math.sin(n.z * 6) * 1.5) * Math.cos(n.z * 8 + n.y * 4);
    v.multiplyScalar(1 + groove * 0.06);
    if (v.y < 0) v.y *= 0.25;
    p.setXYZ(i, v.x, v.y * 0.75, v.z);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat(b.color));
  m.position.y = 0.1;
  g.add(m);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.05, 0.2, 9), mat(b.accent));
  g.add(base);
  g.scale.setScalar(b.scale || 1);
  return { group: tag(g, b.id), parts: { body: m, kind: 'static' } };
}

// ------------------------------------------------------------------ ANEMON
function anemone(b) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 0.5, 9), mat(b.color));
  base.position.y = 0.25;
  g.add(base);
  const tentacles = [];
  const tGeo = new THREE.ConeGeometry(0.06, 0.9, 5);
  tGeo.translate(0, 0.45, 0);
  const tMat = mat(b.accent, { emissive: b.accent, emissiveIntensity: 0.15 });
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.42;
    const p = pivot(Math.cos(a) * r, 0.5, Math.sin(a) * r);
    const t = new THREE.Mesh(tGeo, tMat);
    p.add(t);
    p.rotation.set((Math.random() - 0.5) * 0.6, 0, (Math.random() - 0.5) * 0.6);
    g.add(p);
    tentacles.push(p);
  }
  g.scale.setScalar(b.scale || 1);
  return { group: tag(g, b.id), parts: { tentacles, kind: 'anemone' } };
}

/** Model ikan untuk data di biota.js (semua ikan Reef memakai builder fish). */
export function buildFish(b) {
  return fish(b);
}

/** Dekorasi Reef (statis, tidak dapat diklik). */
export function decorBrainCoral() {
  return brainCoral({ id: 'dekor-karang-otak', color: 0xd9a066, accent: 0xb5763f, scale: 1.3 }).group;
}
export function decorAnemone() {
  return anemone({ id: 'dekor-anemon', color: 0xb06cd8, accent: 0xf0c6ff, scale: 1.0 }).group;
}

// ================================================================ LINGKUNGAN
/** Rumput laut statis = rantai segmen yang sedikit melengkung. */
export function seaweed(height = 2.5, color = 0x2f8f4e) {
  const root = new THREE.Group();
  const n = Math.max(3, Math.round(height / 0.35));
  const bend = (Math.random() - 0.5) * 0.12;   // lengkungan tetap (tidak dianimasikan)
  const geo = new THREE.BoxGeometry(0.16, 0.38, 0.04);
  geo.translate(0, 0.19, 0);
  const m = mat(color);
  let parent = root;
  for (let i = 0; i < n; i++) {
    const s = new THREE.Mesh(geo, m);
    if (i > 0) s.position.y = 0.36;
    s.scale.x = 1 - i / (n * 1.4);
    s.rotation.z = bend;
    parent.add(s);
    parent = s;
  }
  return root;
}

export function rock(size = 1, color = 0x5b6470) {
  const geo = new THREE.DodecahedronGeometry(size, 0);
  const m = new THREE.Mesh(geo, mat(color));
  m.scale.set(1 + Math.random() * 0.6, 0.5 + Math.random() * 0.4, 1 + Math.random() * 0.5);
  m.rotation.y = Math.random() * Math.PI;
  return m;
}

export function branchCoral(color = 0xff7f7f) {
  const g = new THREE.Group();
  const m = mat(color);
  const grow = (parent, len, rad, depth) => {
    const geo = new THREE.CylinderGeometry(rad * 0.7, rad, len, 5);
    geo.translate(0, len / 2, 0);
    const br = new THREE.Mesh(geo, m);
    parent.add(br);
    if (depth <= 0) return;
    for (let i = 0; i < 2 + (Math.random() < 0.4 ? 1 : 0); i++) {
      const p = pivot(0, len * (0.7 + Math.random() * 0.25), 0);
      p.rotation.set((Math.random() - 0.5) * 1.2, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 1.2);
      br.add(p);
      grow(p, len * 0.7, rad * 0.7, depth - 1);
    }
  };
  grow(g, 0.7, 0.12, 3);
  return g;
}

export { THREE };
