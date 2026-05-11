# Maagna — Cek Tanggal Konsumsi

Website untuk mengecek tanggal konsumsi terbaik produk **Maagna Gummy Anti-Maag** berdasarkan kode batch pada kemasan.

**Tech Stack:** Next.js 15 · Supabase · Tailwind CSS · Vercel

---

## Fitur

- 🔍 Input kode batch → tampil tanggal produksi & tanggal konsumsi terbaik
- 🟢🟡🔴 Indikator status (Masih Baik / Segera Habis / Kedaluwarsa)
- 🔐 Halaman admin untuk input data batch baru (`/admin`)
- 📦 Format kode: `MGN-YYYYMMDD-NNN`

---

## Setup

### 1. Clone & Install

```bash
git clone <repo-url>
cd maagna-web
npm install
```

### 2. Buat Project Supabase

1. Buka [supabase.com](https://supabase.com) → buat project baru
2. Masuk ke **SQL Editor** → jalankan isi file `supabase/schema.sql`
3. Salin **Project URL** dan **anon key** dari Settings → API

### 3. Konfigurasi Environment

```bash
cp .env.example .env.local
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
ADMIN_SECRET=password_admin_kamu
```

> `SUPABASE_SERVICE_ROLE_KEY` ada di Settings → API → service_role key (jaga kerahasiaan!)

### 4. Jalankan Lokal

```bash
npm run dev
```

Buka http://localhost:3000

---

## Format Kode Batch

```
MGN - YYYYMMDD - NNN
│       │          └── Nomor urut (001, 002, ...)
│       └──────────── Tanggal produksi
└──────────────────── Prefix Maagna
```

Contoh: `MGN-20260501-001` = produksi 1 Mei 2026, batch pertama

---

## Halaman Admin

Buka `/admin` untuk menambah data batch baru. Butuh password dari `ADMIN_SECRET`.

Klik tombol **Auto** untuk generate kode batch otomatis dari tanggal produksi.

Shelf life otomatis dihitung **6 bulan** dari tanggal produksi.

---

## Deploy ke Vercel

```bash
npm install -g vercel
vercel
```

Atau push ke GitHub dan import di vercel.com. Tambahkan semua env var di Dashboard Vercel → Settings → Environment Variables.

---

## Struktur Project

```
src/
├── app/
│   ├── page.tsx              # Halaman utama (form input kode)
│   ├── cek/[code]/page.tsx   # Halaman hasil pengecekan
│   ├── admin/page.tsx        # Halaman admin
│   └── api/
│       ├── product/[code]/route.ts   # GET product by batch code
│       └── admin/product/route.ts   # POST tambah batch baru
├── lib/
│   ├── supabase.ts           # Supabase client
│   └── utils.ts              # Helper tanggal & status
supabase/
└── schema.sql                # SQL schema + sample data
```
