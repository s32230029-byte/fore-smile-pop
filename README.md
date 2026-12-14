# Fore Coffee · Sip Fore, Smile More

[**Jelajahi gerai 3D**](https://s32230029-byte.github.io/fore-smile-pop/)  ·  [**Lihat display POP**](https://s32230029-byte.github.io/fore-smile-pop/?view=pop)

![Fasad kaca dua lantai Fore dengan lampu gantung dan billboard di sisi pintu](preview.png)

Prototipe *window display* dan *point of purchase* (POP) Fore Coffee. Dari luar, pengunjung melihat logo, tulisan di kaca, dan ruang duduk di balik jendela. Billboard digital di dekat pintu berganti antara slogan dan petunjuk partisipasi. Di dalam, pengunjung bisa memindai kartu di kasir atau memotret gelas personal di konter pengambilan.

## Demo interaktif

Buka tautan di atas atau unduh proyek, ekstrak ZIP dan buka **index.html** di peramban dengan WebGL 2. Model dan tekstur sudah ada dalam HTML. Pembukaan tautan hasil pindai QR membutuhkan koneksi internet.

| Tombol | Tampilan | Interaksi |
| --- | --- | --- |
| 1 | Gerai | Pilih tampak depan, denah lengkap, lantai 1 atau lantai 2. Ketuk billboard di samping pintu untuk mendekat. |
| 2 | Billboard | Ketuk layar untuk mengganti pesan atau biarkan berganti otomatis setiap 6,5 detik. |
| 3 | Kasir | Balik kartu akrilik A5 untuk membaca cara ikut. |
| 4 | Ambil kopi | Masukkan nama, lalu lihat ilustrasi dan QR pada sisi lain gelas. |
| 5 | Display | Lihat panggung foto, panel senyum dan sepasang gelas dari berbagai sudut. |

Seret untuk memutar. Gulir atau cubit untuk memperbesar. Panah kiri dan kanan memindahkan sudut pandang. Tombol **0** mengembalikan kamera. **Simpan PNG** mengambil gambar tanpa panel kontrol. Di ponsel, ketuk **Detail** untuk membuka panel.

## QR dan materi kampanye

Tiga QR mengarah ke panduan demo sesuai titik pemindaian. Buka dari [billboard](https://s32230029-byte.github.io/fore-smile-pop/?panduan=layar), [kasir](https://s32230029-byte.github.io/fore-smile-pop/?panduan=kasir) atau [gelas](https://s32230029-byte.github.io/fore-smile-pop/?panduan=gelas).

Materi presentasi mengusulkan periode entri 18–28 Oktober lewat Instagram atau TikTok dengan **#SipForeSmileMore** dan **#ForeMomentsThatMatter**. Ini adalah prototipe. Situs tidak menerima entri atau mencatat jumlah pemindaian. Nama yang diketik untuk gelas hanya diproses di perangkat.

## Menjalankan dari kode sumber

Gunakan Node.js 20 atau lebih baru dan npm. Jalankan dari folder yang berisi `package.json`.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Buka [http://127.0.0.1:5173](http://127.0.0.1:5173). Setelah mengubah kode, jalankan `npm run build` untuk memperbarui `index.html`. GitHub Pages mengambil hasil build dari direktori utama cabang `main`.

| Berkas | Isi |
| --- | --- |
| `Moment.jsx` dan `style.css` | Antarmuka, kamera, navigasi dan panduan |
| `Frontage.jsx` | Layar digital, stiker kaca, papan nama dan lampu fasad |
| `Building.jsx`, `Floor1Interior.jsx`, `Floor2Interior.jsx` | Gerai dan interior dua lantai |
| `Display.jsx` dan `Print.jsx` | Model panggung, kartu, tekstur dan gelas personal |
| `qr.json` | Tiga URL beserta matriks QR masing-masing |

Jika alamat situs diganti, perbarui URL di README dan build.mjs. Buat ulang nilai `text` dan `bits` pada qr.json dengan empat modul putih di tiap sisi, bangun ulang HTML, dan uji pemindaian.

Model ini diadaptasi dari proyek Fore Coffee 3D untuk presentasi konsep. Visualisasi menggunakan Three.js, React Three Fiber, React dan esbuild. Lihat [lisensi dependensi](THIRD_PARTY_NOTICES.txt).
