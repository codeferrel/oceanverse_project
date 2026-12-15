Storyboard Alur Penggunaan OceanVerse
Marine Ecosystem Explorer — aplikasi desktop edukatif (Electron.js + Three.js)

1. Pengantar
Storyboard ini menggambarkan langkah demi langkah penggunaan OceanVerse, mulai dari klik pertama sampai keluar dari aplikasi. Urutan adegan mengikuti diagram alur pada bagian 2, dengan tiga cabang dari Menu Utama: A Simulasi pencemaran, B Panduan, dan C Eksplorasi zona laut.
Sketsa dibuat dalam bentuk wireframe sederhana (low-fidelity) untuk menunjukkan tata letak, urutan interaksi, dan isi tiap layar, bukan tampilan akhir aplikasi.
Cara membaca setiap adegan
•	Atas: sketsa layar. Bagian yang disorot adalah elemen yang diklik/diubah pengguna.
•	Lingkaran bernomor (1, 2, 3) menunjukkan urutan klik dalam adegan itu.
•	Bawah: nama layar, aksi pengguna, tampilan, audio, animasi, dan adegan berikutnya.
•	Kotak bertanda silang = tempat gambar; garis abu-abu = teks.

3. Storyboard per Adegan
MULAI
Adegan 1 — Mulai → Menu Utama
![gambar1](gambarm2/st1.png)
Layar
Home (Menu Utama)
Aksi pengguna
Pengguna membuka aplikasi (klik ikon OceanVerse / npm start).
Tampilan

Latar laut dengan ikan berenang. Di tengah: judul OceanVerse, subjudul, tombol Jelajahi ekosistem laut, Simulasi pencemaran, dan tombol kecil Panduan, Pengaturan, Credits, Keluar.
Audio
Suara suasana laut (ombak, gelembung) mulai setelah klik pertama.
Animasi
Ikan latar berenang (timing), gelembung naik (secondary action); layar muncul dengan fade-in (slow in).
Lanjut ke

MENU UTAMA
Adegan 2 — Pilih Menu
![gambar2](gambarm2/md2.png)
Layar
Home (Menu Utama)
Aksi pengguna
Pengguna memilih salah satu cabang: (1) Jelajahi ekosistem laut, (2) Simulasi pencemaran, atau (3) Panduan.
Tampilan
Tombol yang diarahkan kursor menyala (hover). Tiga cabang ditandai A, B, C sesuai diagram alur.
Audio
Bunyi klik pendek saat tombol ditekan.
Animasi
Tombol sedikit naik saat hover; transisi layar fade-out → fade-in (slow in & slow out).
Lanjut ke
A → Adegan 3 · B → Adegan 6 · C → Adegan 8

ALUR A · SIMULASI PENCEMARAN
Adegan 3 — Simulasi Pencemaran
![gambar3](gambarm2/md3.png)
Layar
Pollution Simulation
Aksi pengguna
Pengguna masuk ke layar simulasi dan mengamati kondisi awal.
Tampilan
Dua panel berdampingan: Laut bersih (kiri) dan Laut tercemar 0% (kanan). Bawah: panel slider tingkat pencemaran dan panel Dampak (kondisi air, biota, terumbu karang) yang masih sehat.
Audio
Suasana laut tetap berjalan.
Animasi
Ikan di kedua panel berenang dengan lintasan melengkung (arcs).
Lanjut ke
Adegan 4

ALUR A · SIMULASI PENCEMARAN
Adegan 4 — Atur Tingkat Pencemaran
![gambar4](gambarm2/md4.png)
Layar
Pollution Simulation
Aksi pengguna
(1) Geser slider ke tingkat yang diinginkan, contoh 80%. (2) Klik tombol Jalankan simulasi.
Tampilan
Angka persentase di judul slider ikut berubah saat digeser. Tombol Jalankan simulasi disorot.
Audio
Bunyi klik saat tombol ditekan.
Animasi
Belum ada perubahan pada laut sampai tombol ditekan.
Lanjut ke
Adegan 5

ALUR A · SIMULASI PENCEMARAN
Adegan 5 — Tampilkan Perbandingan Kondisi Laut
![gambar5](gambarm2/md5.png)
Layar
Pollution Simulation
Aksi pengguna
Pengguna mengamati perbedaan laut bersih dan laut tercemar, lalu membaca panel Dampak.
Tampilan
Panel kanan: air keruh, sampah plastik jatuh dan mengendap, karang memutih, jumlah ikan berkurang, lapisan minyak dan ikan mati di permukaan. Panel Dampak: indikator turun, teks penjelasan muncul.
Audio
Narasi membacakan penjelasan dampak; subtitle tampil di bawah layar.
Animasi
Perubahan bertahap ±2 detik (slow in & slow out); sampah jatuh berayun (arcs); ikan melambat (timing).
Lanjut ke

ALUR B · PANDUAN
Adegan 12 — Kembali ke Menu Utama?
Adegan 6 — Panduan Aplikasi
![gambar6](gambarm2/md6.png)
Layar
Home (Menu Utama)
Aksi pengguna
Pengguna klik tombol Panduan (atau menekan F1).
Tampilan
Tombol Panduan disorot.
Audio
Bunyi klik.
Animasi
Jendela panduan muncul dengan gerakan naik + fade-in.
Lanjut ke
Adegan 7

ALUR B · PANDUAN
Adegan 7 — Tampilkan Petunjuk Penggunaan
![gambar7](gambarm2/md7.png)
Layar
Jendela Panduan (modal)
Aksi pengguna
Pengguna membaca petunjuk dan dapat memutar video edukasi. (1) Klik X untuk menutup.
Tampilan
Latar Menu Utama diredupkan. Jendela berisi: cara Eksplorasi, cara Simulasi, pintasan keyboard, dan video bersubtitel.
Audio
Audio video intro (opsional diputar).
Animasi
Modal menutup dengan fade-out.
Lanjut ke
Adegan 12 — Kembali ke Menu Utama?

ALUR C · EKSPLORASI ZONA LAUT
Adegan 8 — Eksplorasi Zona Laut → Pilih Zona Laut
![gambar8](gambarm2/md8.png)
Layar
Ecosystem Explorer
Aksi pengguna
Pengguna memilih zona di panel kiri: (1) Permukaan, (2) Terumbu, atau (3) Laut dalam (tombol 1, 2, 3).
Tampilan
Kiri: tombol zona dan daftar biota. Tengah: area 3D biota laut + tombol Rotasi, Zoom, Info. Kanan: panel Info biota (masih kosong).
Audio
Suara laut berubah sesuai zona (semakin dalam semakin teredam).
Animasi
Pergantian zona: fade-out → bangun ulang → fade-in.
Lanjut ke
Surface → 9a · Reef → 9b · Deep → 9c

ALUR C · PILIH ZONA
Adegan 9a — Surface (Permukaan)
Layar
![gambar9a](gambarm2/md9.png)
Ecosystem Explorer
Aksi pengguna
(1) Klik Permukaan.
Tampilan
Air terang, berkas cahaya matahari. Biota: penyu hijau, tuna sirip kuning, ubur-ubur bulan, kawanan ikan teri.
Audio
Suasana laut terang.
Animasi
Berkas cahaya bergoyang, gelembung naik (secondary action).
Lanjut ke
Adegan 10

ALUR C · PILIH ZONA
Adegan 9b — Reef (Terumbu)
![gambar9b](gambarm2/md9b.png)
Layar
Ecosystem Explorer
Aksi pengguna
(1) Klik Terumbu.
Tampilan
Dasar pasir dengan karang warna-warni dan rumput laut. Biota: ikan badut, ikan kakatua, karang otak, bintang laut, anemon.
Audio
Suasana laut sedikit teredam.
Animasi
Rumput laut dan tentakel anemon bergoyang (secondary action).
Lanjut ke
Adegan 10

ALUR C · PILIH ZONA
Adegan 9c — Deep (Laut dalam)
![gambar9c](gambarm2/md9c.png)
Layar
Ecosystem Explorer
Aksi pengguna
(1) Klik Laut dalam.
Tampilan
Gelap, partikel melayang, biota bercahaya. Biota: ikan sungut ganda, ubur-ubur atolla, cacing tabung raksasa.
Audio
Suara sangat teredam dan dalam.
Animasi
Umpan bercahaya berkedip, partikel turun perlahan.
Lanjut ke
Adegan 10

ALUR C · EKSPLORASI ZONA LAUT
Adegan 10 — Interaksi dengan Biota
![gambar10](gambarm2/md10.png)
Layar
Ecosystem Explorer
Aksi pengguna
(1) Klik salah satu biota di area 3D (atau pilih dari daftar). Seret mouse untuk memutar, gulir untuk zoom.
Tampilan
Biota yang diklik diberi lingkaran sorotan; kamera mendekat ke biota tersebut.
Audio
Bunyi klik.
Animasi
Ikan condong sebelum berbelok (anticipation); berhenti perlahan (slow out); ekor masih mengayun (follow through); sorotan cahaya (staging).
Lanjut ke
Adegan 11

ALUR C · EKSPLORASI ZONA LAUT
Adegan 11 — Tampilkan Informasi Biota
![gambar11](gambarm2/md11.png)
Layar
Ecosystem Explorer
Aksi pengguna
Pengguna membaca info biota, lalu (1) klik Putar audio.
Tampilan
Panel kanan: gambar biota, nama, nama latin, habitat, peran, dan teks narasi. Subtitle muncul di bawah area 3D.
Audio
Narasi suara Bahasa Indonesia, kalimat per kalimat, sinkron dengan subtitle.
Animasi
Panel info muncul dengan fade/geser halus.
Lanjut ke
Adegan 12 — Kembali ke Menu Utama?

KEPUTUSAN
Adegan 12 — Kembali ke Menu Utama?
![gambar12](gambarm2/md12.png)
Layar
Layar mana pun (contoh: Explorer)
Aksi pengguna
(1) Klik ‹ Kembali atau tekan Esc.
Tampilan
Tombol Kembali di kiri atas selalu tersedia di setiap layar.
Audio
Narasi berhenti saat pindah layar.
Animasi
Transisi fade-out → fade-in.
Lanjut ke
Ya → Adegan 2 (Menu Utama) · Tidak → Adegan 13 (Keluar)

SELESAI
Adegan 13 — Keluar dari Aplikasi
![gambar13](gambarm2/md13.png)
Layar
Home (Menu Utama)
Aksi pengguna
(1) Klik tombol Keluar.
Tampilan
Tombol Keluar disorot; jendela aplikasi tertutup.
Audio
Semua suara berhenti.
Animasi
—
Lanjut ke
Selesai
