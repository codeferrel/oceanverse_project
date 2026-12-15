// =====================================================================
// Multimedia Engine - fungsi bantu animasi ikan berenang
//   clamp, rand  : batas nilai & angka acak
//   damp         : nilai mendekati target perlahan (slow in & slow out),
//                  tidak bergantung pada frame-rate
//   dampAngle    : versi damp untuk sudut (ikan berbelok lewat arah terdekat)
//   quadBezier   : titik pada kurva Bezier kuadrat (lintasan renang melengkung)
// =====================================================================

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;

export const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt));

export function dampAngle(a, b, lambda, dt) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * (1 - Math.exp(-lambda * dt));
}

export function quadBezier(p0, p1, p2, t, out = {}) {
  const u = 1 - t;
  out.x = u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x;
  out.y = u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y;
  out.z = u * u * p0.z + 2 * u * t * p1.z + t * t * p2.z;
  return out;
}
