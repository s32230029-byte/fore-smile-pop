# Fore Coffee · Sip Fore, Smile More

[**Buka demo 3D di GitHub Pages ↗**](https://s32230029-byte.github.io/fore-smile-pop/)

Visualisasi interaktif **Share Your Smile** untuk presentasi konsep *point of purchase* (POP) Fore Coffee. Pelanggan melihat poster di pintu masuk, membaca cara ikut di kasir, lalu memotret gelas dengan namanya di konter pengambilan.

![Panggung kayu dengan panel senyum, dua sisi gelas personal dan kartu QR](preview.png)

## Membuka demo

Unduh proyek, ekstrak ZIP, lalu buka **[index.html](index.html)** di Chrome atau Edge dengan WebGL 2 aktif. Seluruh model dan gambar ada di dalam berkas HTML. Demo bisa dipakai tanpa koneksi internet dan tanpa memasang Node.js.

| Tampilan | Yang bisa dicoba |
| --- | --- |
| 1 · Display | Ganti nama di gelas dan klik **Balik**. Putar panggung untuk melihat panel senyum, biji kopi, dan daun. |
| 2 · Pintu masuk | Lihat poster A3 pada kaca di samping pintu. |
| 3 · Kasir | Putar kartu akrilik A5 untuk membaca kedua sisi dan buka **Cara ikut kampanye**. |
| 4 · Ambil kopi | Lihat detail ilustrasi, nama dan QR pada sleeve gelas. |
| 5 · Gerai | Tampilkan denah lantai 1, lantai 2 atau keduanya. |

Seret untuk memutar, lalu gulir atau cubit untuk memperbesar. Gunakan tombol **1–5** atau panah kiri dan kanan untuk berpindah tampilan. Tombol **0** mengembalikan kamera. Gunakan **Simpan PNG** untuk mengambil gambar tanpa panel kendali. Di ponsel, ketuk **Detail** untuk membuka pengaturan tampilan.

## Catatan produksi

- Panggung foto menggunakan alas kayu sekitar 56 × 25 cm dan panel hijau melengkung. Ukuran dan bahan merupakan usulan desain.
- Kampanye berlangsung 1–31 Oktober. Periode unggah konten adalah 18–28 Oktober. Gunakan **#SipForeSmileMore** dan **#ForeMomentsThatMatter**.
- Dua QR pada kartu dan gelas memuat panduan teks untuk demo. Pemindaian belum dilacak. Sebelum mencetak, siapkan dua tautan resmi yang dapat diukur, ganti matriks QR, dan uji hasil cetak. Periksa juga QR yang menyatu dengan gambar poster.
- Nama awal di gelas bisa diganti. Aplikasi memproses nama di perangkat pengunjung.

## Menjalankan dari kode sumber

Gunakan Node.js 20 atau lebih baru serta npm. Jalankan dari folder yang memuat `package.json`.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Buka [http://127.0.0.1:5173](http://127.0.0.1:5173). Jalankan ulang perintah setelah mengubah kode. Untuk memperbarui HTML mandiri, jalankan `npm run build`.

| Lokasi | Isi |
| --- | --- |
| `Moment.jsx` | Antarmuka React, kamera, sudut pandang dan interaksi |
| `Display.jsx` | Panggung foto, model gelas dan penempatan media di gerai |
| `Print.jsx` | Tekstur, materi cetak, nama pada gelas dan QR |
| `Building.jsx` dan `Floor1Interior.jsx`, `Floor2Interior.jsx` | Arsitektur gerai dan interior |
| `fore.png, cupFront.png, cupBack.png, poster.jpg, qr.json` | Logo, ilustrasi gelas, poster dan matriks QR |
| `style.css` | Antarmuka desktop dan ponsel |

Untuk mengganti QR, perbarui `text` dan `bits` untuk `tent` dan `cup` di `qr.json`. Setiap string pada `bits` mewakili satu baris matriks, dengan 1 untuk modul hitam dan 0 untuk putih. Sertakan batas putih empat modul di setiap sisi. Jalankan kembali proses build.

Visualisasi menggunakan Three.js, React Three Fiber, React dan esbuild. Daftar lisensi dependensi terdapat dalam [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt). Model gerai diadaptasi dari proyek Fore Coffee 3D. Identitas Fore Coffee dan materi kampanye digunakan untuk visualisasi konsep ini. Ini adalah prototipe untuk presentasi dan tidak menerima pendaftaran kampanye.
