# Dina's Portfolio

Portfolio menggunakan React, Vite, dan Tailwind CSS. Nama file mengikuti bagian yang terlihat di website supaya mudah dicari dan diedit.

## Struktur folder

```text
src/
├── main.jsx                # Menjalankan React, router, dan animasi AOS
├── App.jsx                 # Mengatur URL halaman, Navbar, dan Footer
├── data.js                 # Data proyek, skill/tools, timeline, dan referensi gambar
├── index.css               # Style global
├── pages/
│   ├── Home.jsx            # Mengatur urutan section di halaman utama
│   └── ProjectDetail.jsx   # Detail proyek, pencarian, dan navigasi antarproyek
├── sections/
│   ├── Hero.jsx            # Perkenalan di bagian paling atas
│   ├── About.jsx           # About Me
│   ├── Experience.jsx      # Timeline pendidikan dan pengalaman
│   ├── Tools.jsx           # Daftar skill/tools
│   ├── Projects.jsx        # Kartu proyek dan tombol See more / Show less
│   └── Contact.jsx         # Form kontak
└── components/
    ├── Navbar.jsx          # Navigasi yang tampil di semua halaman
    └── Footer.jsx          # Footer yang tampil di semua halaman

public/assets/
├── proyek/                 # Gambar proyek
├── tools/                  # Ikon tools
└── ...                     # Foto profil dan aset lainnya
```

Alurnya: `main.jsx` membuka `App.jsx`, lalu router memilih halaman di `pages/`. Halaman `Home.jsx` menyusun section dari atas ke bawah. `Navbar` dan `Footer` cukup dipasang sekali di `App.jsx`.

## Mau mengubah apa?

| Yang ingin diubah | File yang dibuka |
| --- | --- |
| Nama, deskripsi, fitur, teknologi, gambar, urutan, atau tautan App Store proyek | `src/data.js`, pada `listProyek` |
| Daftar tools dan skill | `src/data.js`, pada `listTools` |
| Isi timeline pendidikan dan pengalaman | `src/data.js`, pada `timelineExperience` |
| Teks perkenalan | `src/sections/Hero.jsx` |
| Teks About Me | `src/sections/About.jsx` |
| Urutan section di halaman utama | `src/pages/Home.jsx` |
| Tampilan kartu proyek dan perilaku See more | `src/sections/Projects.jsx` |
| Tampilan detail, pencarian, dan navigasi proyek | `src/pages/ProjectDetail.jsx` |
| Menu navigasi atau footer | `src/components/Navbar.jsx` atau `src/components/Footer.jsx` |
| Judul tab browser dan metadata HTML | `index.html` |
| Font dan style global | `src/index.css` |

Untuk menambah proyek, tambahkan satu objek ke `listProyek` dengan `id` yang belum digunakan. Kartu, pencarian, dan navigasi detail akan membaca data tersebut. Urutan `listProyek` menentukan urutan kartu dan tombol Previous/Next; enam proyek pertama tampil sebelum See more.

## Menjalankan proyek

```sh
npm install
npm run dev
```

Buka URL yang ditampilkan Vite di terminal. Port bisa berbeda jika port sebelumnya sedang digunakan.

```sh
npm run lint   # Memeriksa kode
npm run build  # Membuat hasil produksi di folder dist/
```

## Keamanan

Form kontak tetap menggunakan FormSubmit. Form mengirim `_captcha=true` untuk meminta CAPTCHA bawaannya, serta field `_honey` untuk menyaring bot pengisi form. Verifikasi CAPTCHA dilakukan oleh provider setelah submit; widget CAPTCHA tidak ditampilkan di halaman portfolio. Pengujian lokal tidak mengirim email sungguhan.

Opsi CAPTCHA ini dikirim dari browser dan dapat diubah pada request langsung. Integrasi ini membantu mengurangi spam biasa, tetapi bukan gerbang anti-bot yang wajib diverifikasi oleh server portfolio. Untuk menghadapi spam yang sengaja melewati form, diperlukan endpoint server dengan verifikasi CAPTCHA dan rate limiting, atau layanan form yang menegakkan kebijakan tersebut di sisi server.

Batas panjang input dan validasi email membantu pengguna mengisi form. Validasi browser bisa dilewati oleh bot, sehingga bukan pengganti pemeriksaan provider atau pembatasan request di hosting.

`vercel.json` memasang security headers setelah deploy ke Vercel. Content Security Policy membatasi sumber script, font, gambar, dan tujuan form. Inline style tetap diizinkan untuk animasi AOS dan posisi sprite chibi; inline script tidak diizinkan. Header lain mencegah halaman dibingkai situs lain, memaksa penggunaan HTTPS pada kunjungan berikutnya, dan membatasi akses kamera, mikrofon, lokasi, pembayaran, serta USB.

```sh
npm run test:security
```

Tes memeriksa konfigurasi header, integrasi CAPTCHA/honeypot, validasi form, dan perlindungan tautan tab baru. Tes ini tidak membuktikan ketahanan DDoS atau memverifikasi layanan CAPTCHA secara langsung.

### Yang perlu dicek setelah deploy

1. Periksa response headers di DevTools → Network atau dengan `curl -I https://dinaseptyp.vercel.app/` untuk memastikan konfigurasi Vercel sudah diterapkan. Header ini tidak dipasang oleh development server Vite.
2. Periksa menu Firewall di dashboard proyek Vercel untuk proteksi dan traffic mencurigakan. Jika ada serangan aktif, tinjau Attack Challenge Mode dan aturan rate limiting yang tersedia pada paket akun. Repo ini tidak mengubah aturan Firewall akun secara otomatis. CAPTCHA form tidak melindungi seluruh domain dari DDoS.
3. Aktifkan 2FA pada akun GitHub dan Vercel, serta batasi akses repository dan proyek. Mengubah halaman lewat Inspect hanya mengubah tampilan di browser pengunjung, bukan source website di server.
4. Jalankan `npm audit` ketika registry npm dapat diakses. Audit dependency dan pemeriksaan header produksi belum dapat diselesaikan dari lingkungan kerja ini karena akses DNS gagal.

File `.env` dan metadata lokal Vercel diabaikan Git. Jangan menaruh rahasia pada variabel `VITE_*`, karena nilainya dapat masuk ke JavaScript yang dikirim ke browser.

Referensi: [FormSubmit](https://formsubmit.co/) dan [Vercel Firewall](https://vercel.com/docs/vercel-firewall).
