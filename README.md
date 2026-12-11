# NurKu

Aplikasi Islami: Al-Qur’an 114 surah (Arab, latin, terjemahan, audio, tafsir), 9 kitab hadits dengan pencarian lintas kitab,
jadwal sholat + notifikasi, navigasi bawah dan tema gelap, panduan sholat dengan video, koreksi bacaan dengan AI,
tanya AI (khusus Al-Qur’an dan hadits), hitung mundur puasa/lebaran, dan ucapan. Beranda menampilkan renungan
Al-Qur’an yang berganti otomatis setiap hari. Beranda/login menampilkan ucapan
Ramadhan dan efek kembang api pada 1 Ramadhan menurut kalender Umm al-Qura.
Login memakai sistem yang sama dengan KaloriKu (akun tersimpan di browser, password di-hash PBKDF2).

## Hosting di Vercel
1. Upload seluruh folder ini ke repositori baru (jangan hanya `index.html`; folder `api` wajib ikut).
2. Import repositori di Vercel. Di **Settings → Environment Variables** tambahkan `GEMINI_API_KEY` (dari Google AI Studio).
   Opsional: `GEMINI_MODEL` (default `gemini-3.5-flash-lite`).
3. Deploy ulang. Buka URL produksi dan daftar akun.

## Menjalankan lokal
Salin `.env.example` menjadi `.env`, isi `GEMINI_API_KEY` dari Google AI Studio, jalankan `node server.js`, buka `http://localhost:3000`.
Mikrofon dan notifikasi browser membutuhkan HTTPS atau localhost. Pemutar audio hanya tampil di halaman Al-Qur’an.

Jika kunci Gemini belum diatur, halaman Tanya AI dan Koreksi Bacaan akan menampilkan status konfigurasi dan tidak dapat mengirim permintaan AI.
Pencarian lintas kitab memeriksa seluruh teks dari sembilan kitab saat pencarian pertama; koneksi internet diperlukan dan pemuatan dapat memerlukan waktu. Gangguan sementara pada sumber hadis akan dicoba ulang. Data yang berhasil dimuat disimpan sementara di tab browser.

## Sumber data (dipanggil dari browser)
- Al-Qur’an dan tafsir: `https://equran.id/api/v2`
- Hadits: `https://hadis-api-id.vercel.app`
- Jadwal sholat: `https://api.aladhan.com/v1` (metode 20, Kemenag RI)
Alamat ada di konstanta `API` di bagian atas script `index.html` bila perlu diganti.

## Catatan
- Notifikasi sholat berjalan selama NurKu terbuka di browser (tidak ada push server).
- Tanggal Hijriyah memakai kalender Umm al-Qura. Gunakan menu Hitung Mundur untuk koreksi ±1 hari sesuai sidang isbat.
- Koreksi bacaan dan jawaban AI berupa perkiraan, bukan pengganti guru mengaji maupun fatwa ulama.
- Endpoint `/api/ai` dibatasi 20 permintaan per 10 menit per IP. Atur juga batas penggunaan di Google AI Studio.
