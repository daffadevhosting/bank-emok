# Kredito - Aplikasi Pencatat Hutang Modern

Kredito adalah aplikasi pencatat hutang piutang yang dirancang untuk membantu individu atau usaha kecil mengelola keuangan mereka dengan lebih mudah dan efisien. Dibangun dengan teknologi web modern, Kredito menawarkan antarmuka yang bersih, responsif, dan mudah digunakan, serta dilengkapi dengan fitur keamanan untuk melindungi data Anda.

Aplikasi ini berjalan sepenuhnya di sisi klien (browser), menyimpan semua data secara lokal di perangkat Anda menggunakan `localStorage` untuk privasi dan akses offline.

## ✨ Fitur Utama

- **Dashboard Utama**: Lihat ringkasan semua peminjam dan status hutang mereka dalam sekejap.
- **Manajemen Peminjam**: Tambah, lihat, dan kelola daftar orang yang meminjam dari Anda.
- **Detail Pinjaman**: Lacak jumlah pinjaman, tanggal, tujuan, dan sisa tunggakan untuk setiap peminjam.
- **Pencatatan Pembayaran**: Catat setiap pembayaran cicilan dengan mudah untuk memperbarui sisa hutang secara otomatis.
- **Keamanan dengan PIN**:
    - Atur PIN 4-digit untuk mengamankan akses ke aplikasi.
    - Aplikasi akan terkunci dan meminta PIN saat sesi browser baru dimulai.
- **Analisis Keuangan**:
    - Atur modal awal Anda.
    - Pantau modal saat ini dan total keuntungan yang diperoleh dari pembayaran kembali.
- **Backup & Restore**:
    - Amankan data Anda dengan membuat file backup (`.krt`).
    - Pulihkan data dari file backup dengan mudah.
- **Profil Pengguna**: Simpan informasi profil Anda sebagai pemberi pinjaman.
- **Desain Responsif**: Tampilan yang optimal di berbagai perangkat, baik desktop maupun mobile.
- **Notifikasi Toast**: Dapatkan notifikasi berwarna (sukses, error, info) untuk setiap aksi penting.

## 🚀 Teknologi yang Digunakan

- **Framework**: [Next.js](https://nextjs.org/) (dengan App Router)
- **Bahasa**: [JavaScript](https://www.javascript.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Komponen UI**: [Shadcn/ui](https://ui.shadcn.com/)
- **Penyimpanan Data**: Local Storage Browser
- **Grafik**: Recharts

## 🛠️ Cara Menjalankan Proyek

1.  **Clone repositori:**
    ```bash
    git clone https://github.com/daffadevhosting/bank-emok.git
    cd bank-emok
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Jalankan server pengembangan:**
    ```bash
    npm run dev
    ```

4.  Buka [http://localhost:8585](http://localhost:8585) (atau port yang ditampilkan di terminal) di browser Anda.
