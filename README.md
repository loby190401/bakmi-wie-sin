# WIE SIN — Restaurant Management System

Sistem manajemen restoran dengan **Node.js + Express + SQLite** backend untuk dua outlet: **Vienna** dan **Beryl**.

---

## 🚀 Cara Menjalankan (VS Code)

### Langkah 1 — Install Node.js
Download dan install dari https://nodejs.org (versi LTS)

### Langkah 2 — Buka Folder di VS Code
```
File → Open Folder → pilih folder wie-sin
```

### Langkah 3 — Buka Terminal di VS Code
```
Terminal → New Terminal
```

### Langkah 4 — Install Dependencies
```bash
npm install
```

### Langkah 5 — Jalankan Server
```bash
npm start
```

### Langkah 6 — Buka di Browser
Buka browser dan akses:
```
http://localhost:3000
```

### Mode Development (auto-restart)
```bash
npm run dev
```

---

## 👤 Akun Default

| Username | Password | Role |
|----------|----------|------|
| `admin`  | `admin123` | Administrator |

Untuk Leader/CK → klik **Daftar** di halaman login → Admin setujui via **Kelola Pengguna**.

---

## 🗄️ Database

Database SQLite tersimpan di:
```
database/wiesin.db
```

File ini **permanen** — data tidak hilang saat server direstart. File otomatis dibuat saat pertama kali menjalankan server.

---

## 📁 Struktur Proyek

```
wie-sin/
├── server.js              ← Express server (port 3000)
├── package.json           ← Dependencies
├── database/
│   └── db.js              ← SQLite setup & queries
├── routes/
│   ├── auth.js            ← Login, register, logout
│   ├── users.js           ← CRUD pengguna (admin)
│   ├── orders.js          ← Order perlengkapan/bahan
│   ├── laporan.js         ← Laporan harian
│   └── ck.js              ← CK tracking
└── public/                ← Frontend (SPA)
    ├── index.html
    ├── css/main.css
    └── js/
        ├── config.js      ← Daftar item (48/20/28 items)
        ├── api.js         ← HTTP client ke backend
        ├── auth.js        ← Session management
        ├── export.js      ← PDF & Excel export
        └── app.js         ← Router + semua halaman
```

---

## 🔐 Role & Akses

| Role | Akses |
|------|-------|
| **Admin** | Dashboard, kelola pengguna, lihat semua order/laporan, CK |
| **Leader (per outlet)** | Order Perlengkapan, Bahan Kering, Bahan Mentah, Laporan Harian, Riwayat |
| **CK** | CK Tracking, lihat semua order masuk dari outlet |

---

## 📋 Form yang Tersedia

1. **Order Perlengkapan** — Grid 48 item × 31 hari (bulanan)
2. **Order Bahan Kering** — 20 item per hari
3. **Order Bahan Mentah** — 28 item per hari
4. **Laporan Harian** — 28 item (stok awal, masuk, keluar, sisa)
5. **CK Tracking** — 27 item (IN, Vienna, Beryl, Total)

---

## 📤 Export

Semua form mendukung export:
- **PDF** — Format profesional dengan header WIE SIN
- **Excel (.xlsx)** — Spreadsheet yang dapat diedit

---

## 🛠 API Endpoints

```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
GET    /api/auth/me

GET    /api/users
POST   /api/users
PATCH  /api/users/:id/approve
DELETE /api/users/:id

GET    /api/orders/perlengkapan
POST   /api/orders/perlengkapan
GET    /api/orders/bahan-kering
POST   /api/orders/bahan-kering
GET    /api/orders/bahan-mentah
POST   /api/orders/bahan-mentah

GET    /api/laporan
POST   /api/laporan

GET    /api/ck/tracking
POST   /api/ck/tracking
GET    /api/ck/activity
```
