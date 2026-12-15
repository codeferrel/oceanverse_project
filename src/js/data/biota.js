// =====================================================================
// Data Layer - Zona Reef dan ikan yang dapat diklik (Prototype M3)
// Prototype hanya memakai satu zona: Reef (terumbu karang).
// Setiap ikan: id, nama, nama ilmiah, deskripsi singkat, warna, dan
// pengaturan gerak (speed = unit/detik, scale = ukuran model).
// =====================================================================

export const REEF = {
  id: 'reef',
  name: 'Reef (Terumbu Karang)',
  env: {
    top: 0x2aa9c9,        // warna air bagian atas
    bottom: 0x0b4f6e,     // warna air bagian bawah
    fog: 0x177a9a,
    fogDensity: 0.032,
    light: 1.4,
    ambient: 0.8,
    floorColor: 0xd8c08a  // pasir
  }
};

export const FISH = [
  {
    id: 'ikan-badut', name: 'Ikan Badut', latin: 'Amphiprion ocellaris',
    description: 'Ikan badut tinggal di antara tentakel anemon laut. Lendir di tubuhnya melindunginya dari sengatan anemon, dan sebagai gantinya ikan badut membantu membersihkan anemon.',
    color: 0xff7a1a, accent: 0xffffff, belly: 0xffa04d, stripes: true,
    speed: 1.0, scale: 0.6, nearAnemone: true
  },
  {
    id: 'ikan-kakatua', name: 'Ikan Kakatua', latin: 'Scarus sp.',
    description: 'Ikan kakatua mengerik alga dari permukaan karang dengan mulutnya yang mirip paruh. Sisa karang yang ikut termakan keluar sebagai pasir halus.',
    color: 0x2ec4a6, accent: 0x8f5ad8, belly: 0x9ee6d4,
    speed: 1.3, scale: 1.0
  },
  {
    id: 'ikan-kepe-kepe', name: 'Ikan Kepe-kepe', latin: 'Chaetodon sp.',
    description: 'Ikan kepe-kepe bertubuh pipih dengan warna cerah. Banyak jenisnya memiliki bintik gelap di dekat ekor yang mengecoh pemangsa karena mirip mata.',
    color: 0xf2c230, accent: 0x2b2b2b, belly: 0xfff1b3,
    speed: 1.1, scale: 0.75
  },
  {
    id: 'ikan-botana-biru', name: 'Ikan Botana Biru', latin: 'Paracanthurus hepatus',
    description: 'Ikan botana biru memakan plankton dan alga. Di pangkal ekornya terdapat duri tajam yang dipakai untuk mempertahankan diri.',
    color: 0x2f6fe0, accent: 0xf2c230, belly: 0x5d8ff0,
    speed: 1.5, scale: 0.85
  },
  {
    id: 'ikan-betok-hijau', name: 'Ikan Betok Hijau', latin: 'Chromis viridis',
    description: 'Ikan betok hijau hidup berkelompok di atas karang bercabang. Saat merasa terancam, ikan ini segera bersembunyi di sela-sela cabang karang.',
    color: 0x5fe0c0, accent: 0x9ff5e1, belly: 0xc9fbef,
    speed: 1.2, scale: 0.5
  }
];

export function fishById(id) {
  return FISH.find((f) => f.id === id);
}
