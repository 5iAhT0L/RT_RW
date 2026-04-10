# Quick Start Guide

## 5 Langkah Cepat Setup RT/RW System

### Step 1: Install Dependencies

```bash
npm install
```

Pastikan Node.js 16+ sudah terinstall. Check dengan: `node -v`

### Step 2: Setup Database (Neon PostgreSQL)

1. **Create Neon Account**
   - Buka https://neon.tech
   - Sign up (gratis)
   - Create new project

2. **Get Connection String**
   - Di Neon dashboard, copy CONNECTION STRING
   - Format: `postgresql://user:password@host:5432/dbname`

3. **Update .env.local**
   ```
   DATABASE_URL=postgresql://...your-neon-string...
   JWT_SECRET=your_secret_key_change_me
   NEXT_PUBLIC_API_URL=http://localhost:3000
   NODE_ENV=development
   ```

### Step 3: Create Database Schema

**Option A: Using psql (if PostgreSQL installed locally)**

```bash
psql "your-connection-string" < database_schema.sql
```

**Option B: Using Neon Console**

1. Di Neon dashboard, buka SQL Editor
2. Copy-paste semua isi `database_schema.sql`
3. Execute

**Option C: Using Database GUI**

- DBeaver, pgAdmin, atau IDE tools lainnya
- Connect ke database menggunakan CONNECTION STRING
- Execute `database_schema.sql`

### Step 4: Run Development Server

```bash
npm run dev
```

Buka http://localhost:3000

### Step 5: Test Login & Register

1. **Register User Baru**
   - Klik "Register di sini"
   - Isi form (username, password, nama)
   - Click Register

2. **Login**
   - Input username & password
   - Klik Login
   - Redirect ke Dashboard

3. **Admin Access** (untuk testing)
   - Register user pertama dengan username: `admin`
   - Manual update di database untuk role=admin:
     ```sql
     UPDATE users SET role = 'admin' WHERE username = 'admin';
     ```

## Struktur File yang Penting

```
├── .env.local              ← Set DATABASE_URL, JWT_SECRET
├── database_schema.sql     ← Run to create tables
├── pages/
│   ├── api/               ← Backend API routes
│   ├── dashboard.js       ← Main dashboard
│   ├── login.js           ← Login page
│   ├── register.js        ← Register page
│   └── index.js           ← Home page
├── lib/
│   ├── db.js              ← Database connection
│   ├── jwt.js             ← Token handling
│   └── password.js        ← Password hashing
└── README.md              ← Full documentation
```

## Common Issues & Solutions

### ❌ "Error: connect ECONNREFUSED"

- DATABASE_URL salah atau Neon down
- **Fix**: Buka `.env.local` → pastikan CONNECTION STRING benar

### ❌ "Cannot find module 'pg'"

- Dependencies belum terinstall
- **Fix**: Jalankan `npm install` lagi

### ❌ "Login gagal - Invalid credentials"

- Username/password salah atau user belum terdaftar
- **Fix**: Register terlebih dahulu atau login dengan benar

### ❌ "Module not found '@/lib/db'"

- TypeScript path alias belum di-setup
- **Fix**: Restart dev server `npm run dev`

## Testing Features

### Create Jenis Iuran (Admin)

Via API:

```bash
curl -X POST http://localhost:3000/api/iuran/jenis \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "Iuran Bulanan",
    "nominal": 50000,
    "tipe": "bulanan",
    "jatuh_tempo": 10,
    "deskripsi": "Iuran RT bulanan"
  }'
```

### Generate Tagihan (Admin)

```bash
curl -X POST http://localhost:3000/api/iuran/tagihan \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "periode": "2024-04",
    "iuran_id": "uuid-dari-jenis-iuran"
  }'
```

### Submit Payment (User)

```bash
curl -X POST http://localhost:3000/api/pembayaran \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "tagihan_id": "uuid-tagihan",
    "metode": "transfer_manual",
    "bukti_file": "path/to/proof.jpg"
  }'
```

## Get Your Token

Saat login berhasil, response berisi token:

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "...", "username": "user1", "role": "user" }
}
```

Copy token untuk digunakan di API calls.

## Next Steps

✅ System running?
✅ Can register & login?

Lanjut ke:

- [ ] Test membuat Jenis Iuran (admin)
- [ ] Test generate Tagihan
- [ ] Test submit pembayaran
- [ ] Test verifikasi pembayaran (admin)
- [ ] Lihat reports

Refer ke `README.md` untuk dokumentasi lengkap.

Happy coding! 🚀
