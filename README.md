# Peta Tematik Penggunaan Tanah Dusun Dowongan

WebGIS interaktif untuk visualisasi dan analisis penggunaan tanah **Dusun Dowongan** (Kalurahan Banyuraden, Kapanewon Gamping, Kabupaten Sleman, Daerah Istimewa Yogyakarta).

## Identitas Pembuat
- **Nama**: Jauza Arian Nafis
- **NIT**: 2502010120
- **Kelas**: SPIP-D

## Fitur Utama
- **5 Mode Peta Tematik Dinamis**: Penggunaan Tanah Umum (10 kelas), Status Pendaftaran Tanah, Penguasaan Tanah, Indikasi Tanah Terlantar, dan Wilayah RT/RW.
- **Legenda Interaktif**: Klik kelas pada legenda untuk menampilkan/menyembunyikan bidang pada peta secara langsung, lengkap dengan jumlah bidang dan luas (ha).
- **Filter Multi-Kriteria & Pencarian Cepat**: Cari berdasarkan `NUB`, `RW`/`RT` (bertingkat), penggunaan, status pendaftaran, penguasaan, atau nama kalurahan.
- **Statistik & Grafik Dinamis**: Kartu KPI, diagram donat SVG, dan diagram batang interaktif (toggle **Luas (ha)** / **Bidang**) yang ikut berubah mengikuti filter aktif.
- **Tabel Atribut Slide-Up**: Pencarian cepat, pengurutan kolom (termasuk luas geodesik `m²`), paginasi, klik baris untuk zoom & highlight bidang.
- **Peralatan WebGIS Lengkap**:
  - Zoom In/Out, Zoom Dusun Dowongan (`H`), Lihat Wilayah Sleman, Lokasi Saya (GPS)
  - Ukur Jarak (garis) & Ukur Luas (poligon) secara geodesik
  - Tandai Koordinat (Pin) & Hapus Pengukuran
  - Toggle Tooltip Hover & Label NUB
  - Pemilih 6 Peta Dasar (*Google Hybrid*, *Google Satelit*, *OpenStreetMap*, *Esri Topo*, *Carto Positron*, *Carto Dark*)
  - Kompas arah utara, koordinat live (`DD` / `DMS`), skala grafis
  - Ekspor hasil filter ke **CSV** / **GeoJSON**, Cetak Peta / PDF, dan Layar Penuh (`F`)

## Cara Menjalankan
Aplikasi bersifat *self-contained* menggunakan OpenLayers 10.7.0 lokal. Buka langsung file `index.html` di browser modern, atau sajikan melalui server statis (misalnya `python3 -m http.server` atau GitHub Pages).