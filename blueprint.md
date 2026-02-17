# Blueprint Aplikasi Login

## Ringkasan

Aplikasi ini adalah sistem login sederhana dengan halaman terpisah untuk login, registrasi, dasbor pengguna, dan dasbor admin. Aplikasi ini menggunakan HTML, CSS, dan JavaScript vanilla, dengan data pengguna disimpan di Local Storage.

## Desain dan Fitur

### Versi 1 (Awal)

*   **Struktur File:**
    *   `index.html`: Halaman login.
    *   `register.html`: Halaman pendaftaran.
    *   `dashboard.html`: Halaman dasbor untuk pengguna biasa.
    *   `admin.html`: Halaman dasbor untuk superuser.
    *   `css/style.css`: File styling dasar.
    *   `js/main.js`: Logika untuk proses login.
    *   `js/register.js`: Logika untuk pendaftaran pengguna baru.
*   **Fitur Fungsional:**
    *   Pengguna dapat membuat akun baru.
    *   Pengguna dapat login dengan akun yang sudah ada.
    *   Ada akun admin khusus (`admin`/`admin`).
    *   Pengguna yang berhasil login akan diarahkan ke dasbor yang sesuai.
    *   Data pengguna disimpan di Local Storage.

### Versi 2 (Peningkatan Visual)

*   **Perubahan Desain:**
    *   Latar belakang gradien animasi yang dinamis.
    *   Efek "glassmorphism" pada formulir untuk tampilan modern.
    *   Input field dengan efek cahaya saat aktif.
    *   Ikon ditambahkan ke setiap input field untuk kejelasan.
    *   Menggunakan font "Poppins" yang lebih modern.
    *   Tombol dengan efek hover yang menarik.

### Versi 3 (Login Fleksibel & Registrasi Lengkap)

*   **Halaman Registrasi:**
    *   Menambahkan kolom untuk konfirmasi password, email, dan nomor KTP.
    *   Validasi data input, termasuk kesesuaian password, panjang KTP, format email, dan keunikan username.
*   **Halaman Login:**
    *   Memungkinkan pengguna untuk login menggunakan username, email, atau KTP.

### Versi 4 (Perbaikan & Peningkatan Keamanan)

*   **Perbaikan Login:**
    *   Menambahkan `.trim()` pada input login dan registrasi untuk menghapus spasi yang tidak diinginkan, memastikan proses perbandingan data lebih andal.
*   **Peningkatan Registrasi:**
    *   Memperbarui validasi untuk memastikan tidak hanya username, tetapi juga email dan KTP bersifat unik sebelum mendaftarkan pengguna baru.

### Versi 5 (Desain Profesional - Tema Gelap)

*   **Perombakan Visual Total:**
    *   Mengimplementasikan **tema gelap (dark mode)** yang modern dan profesional di seluruh aplikasi.
    *   Menggunakan palet warna baru: biru primer cerah, latar belakang abu-abu sangat gelap, dan permukaan kartu yang sedikit lebih terang.
    *   Menambahkan **tekstur noise** halus pada latar belakang untuk memberikan nuansa premium.
    *   Memperbarui tipografi menggunakan font "Poppins" dengan hirarki ukuran yang jelas.
    *   Menyempurnakan **efek bayangan (box-shadow)** pada container dan tombol untuk menciptakan ilusi kedalaman (lifted look).
    *   Menambahkan **efek cahaya (glow)** pada input field yang aktif dan tombol untuk interaktivitas yang lebih baik.
    *   Mendesain ulang halaman `dashboard.html` dan `admin.html` agar selaras dengan estetika baru.

### Versi 6 (Penyederhanaan)

*   **Penghapusan Logo:** Menghapus logo "Pro" dari halaman login dan registrasi untuk tampilan yang lebih bersih dan sesuai permintaan.

### Versi 7 (Perbaikan Konsistensi Layout)

*   **Perbaikan Ukuran Form:**
    *   Menerapkan `box-sizing: border-box;` secara global ke semua elemen.
    *   Tindakan ini memastikan bahwa `padding` dan `border` dihitung *di dalam* total lebar dan tinggi elemen, bukan ditambahkan di luarnya.
    *   Hasilnya, tombol dan kolom input yang memiliki `width: 100%` sekarang benar-benar memiliki lebar visual yang sama, menciptakan tampilan formulir yang rapi dan sejajar.

## Rencana Perubahan Saat Ini

*   [x] Menambahkan aturan `box-sizing: border-box;` ke selektor universal `*` di `css/style.css`.
*   [x] Memperbarui `blueprint.md` untuk mencatat perbaikan konsistensi layout.