# 🗳️ PEMIRA 2026 - VOTER FRONTEND PORTAL
**Portal Bilik Suara Digital Mahasiswa (Mobile-First & Zero-Linkability)**  
*Didesain untuk kecepatan tinggi, ramah ponsel, dan perlindungan privasi suara mutlak.*

---

## 🌟 Fitur Utama

1. **Bilik Suara Interaktif (Digital Voting Booth)**:
   - Pemilihan terstruktur per kategori kursi (BEM, MPM, & HMJ sesuai jurusan mahasiswa).
   - Modal detail visi, misi, dan program kerja unggulan setiap paslon.
   - Sticky action bar yang menampilkan progres pemilihan (`2/3 Kursi Dipilih`).
2. **Review & Konfirmasi Akhir (Two-Step Verification)**:
   - Ringkasan pilihan sebelum dikirim secara final.
   - Perlindungan anti-bot via **Cloudflare Turnstile**.
3. **Tanda Terima Kriptografis (Digital Receipt Card)**:
   - Token bukti suara `VOTE-RCPT-XXXXXXXX-XXXXXXXX` berstandar HMAC-SHA256.
   - Fitur salin token dan cetak/simpan sebagai PDF bukti keikutsertaan.
4. **Portal Verifikasi Publik (`/verify-receipt`)**:
   - Memungkinkan siapa pun memverifikasi keabsahan tanda terima suara di kotak suara digital tanpa membocorkan pilihan.
5. **Mode Dev Simulation (Instan Testing)**:
   - Tombol simulasi akun DPT langsung di UI tanpa perlu konfigurasi Google OAuth Client ID saat pengembangan.

---

## 🚀 Panduan Memulai Cepat (Quick Start)

### 1. Salin Konfigurasi Environment
Salin file `.env.example` ke `.env`:
```bash
cp .env.example .env
```
Isi konfigurasi di `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_TURNSTILE_SITE_KEY=1x00000000000000000000AA
```

### 2. Jalankan Server Development
```bash
npm install
npm run dev
```
Aplikasi akan aktif di `http://localhost:5173`.

### 3. Build untuk Produksi
```bash
npm run build
```
Hasil build statis tersimpan di folder `dist/` dan siap di-deploy ke Cloudflare Pages, Vercel, atau Nginx.

---

## 🎨 Design System

Semua styling memakai **design token** (`src/index.css` → `@theme`) dan
**komponen UI bersama** (`src/components/ui/`: `Button`, `Panel`, `Badge`, `Modal`).

Lihat [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) untuk daftar token, varian
komponen, dan aturan konsistensi (mis. tidak boleh menulis hex warna langsung).

