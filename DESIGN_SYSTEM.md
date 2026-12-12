# 🎨 Design System — PEMIRA 2026 Frontend

Semua warna, font, radius, dan bayangan UI **tidak boleh** ditulis hardcoded.
Semuanya berasal dari design token di `src/index.css` (blok `@theme`) dan
komponen bersama di `src/components/ui/`.

---

## 1. Design token (`src/index.css` → `@theme`)

| Token | Nilai | Token | Nilai |
|---|---|---|---|
| `ink` | `#212e5d` (navy utama) | `gold` | `#dca92b` |
| `ink-deep` | `#232f64` | `gold-deep` | `#c49520` |
| `ink-soft` | `#2c3a70` | `gold-soft` | `#fdf4dc` |
| `muted` | `#57607e` (teks sekunder) | `clay` | `#9f5550` (terracotta) |
| `muted-soft` | `#7b8398` | `clay-soft` | `#f7e9e8` |
| `line` | `#c8d1d9` (border) | `teal` | `#00828a` |
| `line-soft` | `#9ca5c7` | `teal-deep` | `#006e74` |
| `line-light` | `#dde3e9` | `teal-soft` | `#e0f2f3` |
| `paper` | `#efefef` (latar) | `success` / `success-soft` | `#047857` / `#d1fae5` |
| `paper-2` | `#f7f9fa` | `warn` / `warn-soft` | `#b45309` / `#fef3c7` |
| `mist` | `#e6eaef` | `danger` / `danger-soft` | `#b91c1c` / `#ffe4e6` |

Contoh pemakaian: `bg-paper-2`, `text-muted`, `border-line`, `bg-teal text-white`.

### Font

| Token | Font | Pemakaian |
|---|---|---|
| `font-display` | Anton | Judul besar / poster (`font-anton` = alias) |
| `font-title` | Bebas Neue | Label kapital, badge (`font-bebas` = alias) |
| `font-sans` | Plus Jakarta Sans | Body text (default `font-sans`) |
| `font-mono` | JetBrains Mono | Token kriptografi, NIM (`font-mono`) |

### Shadow "board game"

Satu-satunya gaya bayangan (hard offset tanpa blur):
`shadow-board-xs` (2px) · `shadow-board-sm` (3px) · `shadow-board` (4px) ·
`shadow-board-md` (5px) · `shadow-board-lg` (6px) · `shadow-board-xl` (8px),
plus varian berwarna: `shadow-board-sm-teal`, `shadow-board-xs-line`, dst.

---

## 2. Komponen bersama (`src/components/ui/`)

| Komponen | Kegunaan |
|---|---|
| `<Button>` | Semua tombol. `variant`: `primary`, `gold`, `teal`, `outline`, `subtle`, `ghost`, `danger`. `size`: `sm`, `md`, `lg`. Mendukung `to` (router), `href` (eksternal), atau elemen `button`. |
| `<Panel>` | Wadah kartu tactile. `tone`: `white`, `paper`, `ink`, `teal`, `gold`, `danger`, `success`. `size`: `sm`, `md`, `lg`. |
| `<Badge>` | Label status pill: `ink`, `gold`, `teal`, `clay`, `success`, `warn`, `danger`, `neutral`. |
| `<Modal>` | Shell modal seragam (backdrop blur, tombol close, Escape, scroll-lock, `role="dialog"`). |
| `<PanelHeader>` | Header panel: ikon + judul + deskripsi + aksi. |

```tsx
import { Badge, Button, Modal, Panel } from '../components/ui';

<Panel size="lg" className="p-6">
  <Badge tone="teal">Terverifikasi</Badge>
  <Button variant="primary" size="lg" to="/booth">Masuk Bilik Suara</Button>
</Panel>
```

---

## 3. Aturan konsistensi

1. **Jangan tulis hex warna** di JSX (`text-[#212e5d]`). Gunakan token.
2. **Jangan buat tombol bespoke.** Pakai `<Button>` agar hover/focus/disabled seragam.
3. **Satu komponen per tampilan.** Tanda terima hanya ada di `VoteReceiptCard`
   (dipakai halaman `/receipt` dan setelah pencoblosan).
4. **Semua modal** harus memakai `<Modal>`.
5. **Aksesibilitas**: ikon tombol wajib punya `aria-label`; form wajib punya `<label>`;
   status dinamis memakai `role="status"`/`role="alert"`.
6. **Fokus keyboard** sudah diatur global (outline teal) di `src/index.css`.
7. **Animasi** dihormati otomatis lewat `prefers-reduced-motion`.
8. **Lebar halaman** konsisten: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`.
