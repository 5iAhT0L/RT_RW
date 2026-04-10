# Product Requirements Document (PRD)

## Sistem Informasi RT/RW – Fitur Iuran & Pendukung

**Project:** RT/RW Information System  
**Version:** 1.0 (MVP)  
**Date Created:** April 7, 2026  
**Target Launch:** 1 Week (MVP)  
**Document Owner:** Programming Club - Bakwan Studio

---

## 1. EXECUTIVE SUMMARY

### Problem Statement

Pengelolaan iuran RT/RW masih dilakukan secara manual (catatan buku/Excel), menyebabkan:

- Rentan kesalahan pencatatan dan transparansi rendah
- Warga kesulitan melacak riwayat pembayaran mereka
- Admin menghabiskan waktu berharga untuk administrasi manual
- Konflik terkait pembayaran karena kurangnya dokumentasi jelas

### Proposed Solution

Membangun sistem informasi digital yang mengintegrasikan:

- **Manajemen iuran** (penetapan, penagihan, pembayaran, verifikasi)
- **Transparansi keuangan** (laporan real-time untuk admin dan warga)
- **Fitur pendukung** (announcement, data warga, layanan, voting)

Solusi ini akan dideploy untuk **10 RT** awal dengan fokus MVP pada **fitur Iuran** dalam **1 minggu**.

### Success Criteria (KPI)

1. **Payment Compliance Rate ≥ 90%** – Minimal 90% warga melakukan pembayaran iuran pada waktu yang ditentukan
2. **System Uptime ≥ 99%** – Sistem tersedia sepanjang waktu kecuali maintenance
3. **Admin Time Reduction ≥ 70%** – Pengurus menghemat waktu administratif minimal 70% dibanding manual
4. **User Adoption ≥ 85%** – Minimal 85% warga aktif menggunakan sistem dalam 1 bulan
5. **Payment Verification ≤ 24 Hours** – Bukti pembayaran diverifikasi dalam max 24 jam

---

## 2. USER EXPERIENCE & FUNCTIONALITY

### 2.1 User Personas

**Persona 1: Admin/Pengurus (Ketua RT & Bendahara)**

- **Name:** Pak Ahmad (Ketua RT)
- **Goals:** Mengelola iuran efisien, memastikan transparansi, mengurangi konflik
- **Pain Points:** Mencatat pembayaran manual, mengelola reminder, membuat laporan
- **Tech Proficiency:** Medium (bisa gunakan smartphone dan web)

**Persona 2: Pembina/Ketua RW (Pengawas)**

- **Name:** Pak Budi (Ketua RW)
- **Goals:** Mengawasi kinerja RT, memantau transparansi keuangan, memastikan compliance
- **Pain Points:** Sulit monitoring multiple RT, kurang visibilitas atas status keuangan tiap RT
- **Tech Proficiency:** Medium (web-based, read-only access needed)

**Persona 3: Warga (Kepala Keluarga)**

- **Name:** Bu Siti (Penghuni rumah)
- **Goals:** Memudahkan pembayaran iuran, tracking history, melihat transparansi kas
- **Pain Points:** Tidak tahu kapan harus bayar, kejelasan penggunaan dana
- **Tech Proficiency:** Low-Medium (mobile-first preference)

---

### 2.2 User Stories & Acceptance Criteria

#### **PHASE 1: MVP - Fitur Iuran (Target 1 minggu)**

##### Story 1.1: Admin Membuat Jenis Iuran

**As a** Admin (Ketua/Bendahara)  
**I want to** membuat dan mengatur jenis iuran  
**So that** warga tahu apa yang harus dibayar

**Acceptance Criteria:**

- [ ] Admin dapat membuat jenis iuran baru (form dengan nama, nominal, deskripsi)
- [ ] Admin dapat menentukan tipe iuran: Bulanan / Insidental
- [ ] Admin dapat mengatur jadwal pembayaran (tanggal jatuh tempo)
- [ ] Admin dapat mengedit dan menghapus jenis iuran (soft delete)
- [ ] Sistem validasi: nominal harus angka positif, tanggal harus valid
- [ ] Notifikasi sukses ditampilkan setelah iuran dibuat

---

##### Story 1.2: Sistem Generate Tagihan Iuran Otomatis

**As a** System  
**I want to** generate tagihan otomatis untuk setiap warga  
**So that** tidak ada warga yang terlewat

**Acceptance Criteria:**

- [ ] Sistem otomatis membuat tagihan berdasarkan jenis iuran yang telah dibuat
- [ ] Tagihan dibuat per rumah (kepala keluarga)
- [ ] Tagihan menampilkan: nama warga, nominal, jatuh tempo, nomor rumah
- [ ] Status tagihan default = "Belum Bayar"
- [ ] Admin dapat melihat daftar semua tagihan per periode (bulan/tahun)

---

##### Story 1.3: Warga Melihat Tagihan & Melakukan Pembayaran

**As a** Warga  
**I want to** melihat tagihan saya dan melakukan pembayaran  
**So that** saya bisa bayar dengan mudah dan tepat waktu

**Acceptance Criteria:**

- [ ] Warga dapat login dengan nomor rumah/identitas
- [ ] Dashboard menampilkan: tagihan bulan ini, saldo, riwayat
- [ ] Warga dapat melihat detail tagihan (jumlah, jatuh tempo, jenis iuran)
- [ ] Warga dapat submit pembayaran melalui 2 metode:
  - Manual Transfer: upload bukti transfer (foto/PDF)
  - Cash/Pembayaran Langsung: konfirmasi pembayaran (nama Admin yang terima, tanggal)
- [ ] Form pembayaran menampilkan nomor rekening/petunjuk pembayaran
- [ ] Sistem validasi: file upload max 5MB, format JPG/PNG/PDF
- [ ] Notifikasi "Pembayaran dikirim untuk verifikasi" ditampilkan

---

##### Story 1.4: Admin Verifikasi Pembayaran

**As a** Admin  
**I want to** memverifikasi pembayaran dari warga  
**So that** status pembayaran akurat dan transparan

**Acceptance Criteria:**

- [ ] Admin melihat daftar pembayaran yang menunggu verifikasi
- [ ] Admin dapat melihat bukti pembayaran (preview gambar/dokumen)
- [ ] Admin dapat: Setujui / Tolak / Minta Konfirmasi Ulang
- [ ] Jika disetujui: status tagihan berubah menjadi "Lunas", catatan waktu verifikasi
- [ ] Jika ditolak: warga diberi notifikasi + alasan penolakan
- [ ] Admin dapat menambah catatan/note pada setiap verifikasi
- [ ] Riwayat verifikasi tersimpan (audit trail)

---

##### Story 1.5: Warga & Admin Melihat Riwayat & Transparansi

**As a** Warga  
**I want to** melihat riwayat pembayaran dan transparansi kas RT  
**So that** saya tahu sudah bayar apa saja dan kemana dana digunakan

**Acceptance Criteria:**

- [ ] Warga dapat melihat riwayat pembayaran pribadi (tabel: tanggal, iuran, status, nominal)
- [ ] Admin dapat melihat laporan iuran: ringkasan per periode, total pemasukan, status pembayaran
- [ ] Dashboard transparansi menampilkan:
  - Total iuran diterima bulan ini
  - Jumlah warga yang sudah bayar vs belum
  - Grafik ringkas penerimaan iuran (per bulan atau per jenis iuran)
- [ ] Admin dapat export laporan ke file CSV/PDF
- [ ] Warga dapat melihat ringkas transparansi (tidak bisa lihat data warga lain)

---

##### Story 1.6: Reminder Otomatis Jatuh Tempo

**As a** System  
**I want to** mengirim reminder kepada warga tentang jatuh tempo  
**So that** warga tidak lupa untuk membayar

**Acceptance Criteria:**

- [ ] Sistem mengirim reminder 3 hari sebelum jatuh tempo (via notifikasi in-app, SMS/email jika tersedia)
- [ ] Reminder dikirim: nama iuran, nominal, tanggal jatuh tempo
- [ ] Admin dapat customize kapan reminder dikirim (3 hari? 1 hari? hari H?)
- [ ] Reminder hanya dikirim ke warga yang belum bayar
- [ ] Admin dapat manual send reminder kapan saja

---

##### Story 1.7: Pembina Monitoring Status Iuran Multiple RT

**As a** Pembina (Ketua RW)  
**I want to** memonitor status iuran semua RT di bawah asuhan saya  
**So that** saya dapat memastikan transparansi dan compliance di setiap RT

**Acceptance Criteria:**

- [ ] Pembina hanya dapat melihat (read-only) data dari RT yang ditugaskan
- [ ] Dashboard Pembina menampilkan:
  - Daftar semua RT yang dimonitor
  - Ringkas status iuran per RT (jumlah pembayaran, persentase compliance)
  - Total pemasukan iuran per RT
  - Jumlah warga belum bayar per RT
- [ ] Pembina dapat melihat detail laporan keuangan per RT (tidak bisa edit)
- [ ] Pembina dapat melihat trend pembayaran (grafik per bulan)
- [ ] Pembina TIDAK dapat: membuat iuran, verifikasi pembayaran, atau edit data (hanya monitor)
- [ ] Sistem mencatat aktivitas pembina sebagai audit log
- [ ] Admin dapat menulis pengumuman (title, content, gambar optional)
- [ ] Pengumuman ditampilkan di dashboard warga
- [ ] Warga dapat melihat tanggal pengumuman dan nama pembuat
- [ ] Admin dapat edit/hapus pengumuman

---

##### Story 2.2: Manajemen Data Warga

**As a** Admin  
**I want to** mengelola data seluruh warga di sistem  
**So that** data terorganisir dan mudah diakses

**Acceptance Criteria:**

- [ ] Admin dapat menambah warga baru (form: nomor rumah, nama KK, kontak, identitas)
- [ ] Admin dapat edit dan hapus data warga
- [ ] Data warga tersimpan aman (hanya admin yang bisa lihat detail)
- [ ] Export daftar warga ke CSV

---

##### Story 2.3: Kelola Kas RT (Pemasukan & Pengeluaran)

**As a** Admin  
**I want to** mencatat pemasukan dan pengeluaran kas RT  
**So that** seluruh transaksi keuangan tercatat dengan jelas

**Acceptance Criteria:**

- [ ] Admin dapat menambah catatan pengeluaran (deskripsi, nominal, tanggal, kategori)
- [ ] Pemasukan iuran otomatis tercatat dari konfirmasi pembayaran
- [ ] Dashboard kas menampilkan: saldo awal, total pemasukan, total pengeluaran, saldo akhir
- [ ] Transparansi kas: warga dapat melihat ringkas (tanpa detail kecil)
- [ ] Laporan kas dapat diexport

---

##### Story 2.4: Pengajuan Layanan (Surat Domisili, Pengantar)

**As a** Warga  
**I want to** mengajukan surat domisili atau surat pengantar  
**So that** saya tidak perlu datang langsung ke rumah Ketua

**Acceptance Criteria:**

- [ ] Warga dapat membuat permintaan layanan (tipe: Domisili / Pengantar / Lainnya)
- [ ] Admin menerima notifikasi ada permintaan baru
- [ ] Admin dapat memberi status: proses / selesai, dengan catatan
- [ ] Warga dapat download surat ketika status = selesai
- [ ] Riwayat permintaan tersimpan

---

##### Story 2.5: Jadwal Kegiatan RT

**As a** Admin  
**I want to** membuat dan publish jadwal kegiatan RT  
**So that** warga tahu kapan ada kegiatan apa

**Acceptance Criteria:**

- [ ] Admin dapat membuat kegiatan (nama, deskripsi, tanggal, jam, lokasi)
- [ ] Kegiatan ditampilkan di dashboard warga
- [ ] Warga dapat lihat detail dan RSVP (hadir/tidak)
- [ ] Admin dapat melihat siapa saja yang RSVP

---

##### Story 2.6: Voting / Musyawarah Digital

**As a** Admin  
**I want to** membuat voting untuk keputusan bersama  
**So that** transparansi keputusan dan partisipasi warga lebih baik

**Acceptance Criteria:**

- [ ] Admin dapat membuat voting (pertanyaan, opsi, deadline)
- [ ] Warga dapat vote sekali per voting
- [ ] Hasil voting ditampilkan real-time atau setelah deadline
- [ ] Admin dapat melihat detail voting (siapa aja yang vote apa)

---

### 2.3 Non-Goals (Tidak Termasuk MVP)

- **Payment Gateway Integration** – Fase 1 hanya support manual transfer & cash
- **SMS/Email Notification** – Fase 1 hanya notifikasi in-app (SMS/Email jika budget tersedia)
- **Mobile App Native** – Fase 1 adalah web-based, responsive untuk mobile
- **Accounting System** – Hanya pencatatan iuran, bukan full accounting
- **Multi-bahasa** – Bahasa Indonesia saja untuk MVP
- **Advanced Analytics/BI** – Hanya laporan basic

---

## 3. TECHNICAL SPECIFICATIONS

### 3.1 Technology Stack

| Layer              | Technology                     | Reason                                                         |
| ------------------ | ------------------------------ | -------------------------------------------------------------- |
| **Frontend**       | Next.js (React)                | Full-stack framework, SSR/SSG, built-in API routes, fast build |
| **Backend**        | Next.js API Routes (Node.js)   | Unified full-stack, rapid development, async-friendly          |
| **Database**       | PostgreSQL (Neon)              | Structured data (relational), serverless, scalable, free tier  |
| **Authentication** | JWT                            | Stateless, secure for web & future mobile                      |
| **File Storage**   | Vercel Blob                    | For payment proof images, integrated with Vercel               |
| **Deployment**     | Vercel / Docker + Linux Server | Zero-config deployment, auto-scaling, or self-hosted           |

---

### 3.2 Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    NEXT.JS FULL-STACK                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           FRONTEND (React Components)                 │  │
│  │  ├─ Admin Dashboard (Iuran, Verifikasi, Laporan)    │  │
│  │  ├─ Warga Portal (Tagihan, Pembayaran, History)     │  │
│  │  └─ Responsive Design (Desktop & Mobile)            │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↕                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │      API ROUTES (pages/api)                          │  │
│  │  ├─ /api/auth (login, register, logout)            │  │
│  │  ├─ /api/iuran (jenis iuran, tagihan, pembayaran)  │  │
│  │  ├─ /api/residents (data warga)                     │  │
│  │  ├─ /api/verification (verifikasi pembayaran)      │  │
│  │  ├─ /api/reports (laporan keuangan)                │  │
│  │  ├─ /api/announcements (pengumuman)                │  │
│  │  └─ /api/upload (upload bukti pembayaran)          │  │
│  │                                                      │  │
│  │  Middleware:                                         │  │
│  │  ├─ JWT Authentication                             │  │
│  │  ├─ Role-based Authorization (Admin, Pembina, User) │  │
│  │  ├─ Error Handling & Logging                        │  │
│  │  └─ Input Validation                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                        ↕                                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │      DATABASE LAYER (PostgreSQL - Neon)             │  │
│  │  Tables:                                             │  │
│  │  ├─ Users (id, username, password, role, rumah_id) │  │
│  │  ├─ Rumah (id, nomor_rumah, kepala_keluarga, dll)  │  │
│  │  ├─ JenisIuran (id, nama, nominal, tipe, jatuh_tempo)  │  │
│  │  ├─ Tagihan (id, rumah_id, iuran_id, periode, status)  │  │
│  │  ├─ Pembayaran (id, tagihan_id, bukti, status, dll) │  │
│  │  ├─ Berita (id, admin_id, title, content, tanggal)  │  │
│  │  ├─ Kas (id, tipe, deskripsi, nominal, tanggal)    │  │
│  │  ├─ Kegiatan (id, nama, tanggal, rsvp data)        │  │
│  │  ├─ LayananRequest (id, rumah_id, tipe, status)    │  │
│  │  └─ Voting (id, pertanyaan, opsi, votes, deadline) │  │
│  │                                                      │  │
│  │  File Storage:                                       │  │
│  │  └─ Vercel Blob (bukti_pembayaran) │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

### 3.3 API Endpoints (Core MVP)

#### Authentication

```
POST   /api/auth/login         - Login admin/warga
POST   /api/auth/register      - Register user baru
POST   /api/auth/logout        - Logout
GET    /api/auth/me            - Get current user info
```

#### Iuran Management

```
POST   /api/iuran/jenis        - Create jenis iuran (Admin)
GET    /api/iuran/jenis        - List semua jenis iuran
PUT    /api/iuran/jenis/:id    - Edit jenis iuran (Admin)
DELETE /api/iuran/jenis/:id    - Delete jenis iuran (Admin)

POST   /api/iuran/tagihan/generate  - Generate tagihan (Admin, auto/manual)
GET    /api/iuran/tagihan            - Get tagihan (Admin: semua, User: milik sendiri)
GET    /api/iuran/tagihan/:id        - Get detail tagihan
```

#### Pembayaran

```
GET    /api/pembayaran/pending       - List pending pembayaran (Admin)
POST   /api/pembayaran/submit        - Submit pembayaran (User)
GET    /api/pembayaran/history       - History pembayaran user
PUT    /api/pembayaran/:id/verify    - Verify pembayaran (Admin)
PUT    /api/pembayaran/:id/reject    - Reject pembayaran (Admin)
POST   /api/pembayaran/upload        - Upload bukti pembayaran
```

#### Laporan & Transparansi

```
GET    /api/reports/iuran-summary    - Laporan ringkas iuran (Admin)
GET    /api/reports/kas              - Laporan kas (Admin)
GET    /api/reports/warga-status     - Status pembayaran per warga (Admin)
GET    /api/reports/export           - Export laporan (CSV/PDF)
```

#### Pembina Monitoring

```
GET    /api/pembina/dashboard        - Dashboard monitoring pembina (Pembina read-only)
GET    /api/pembina/rt-list          - Daftar RT yang dimonitor (Pembina)
GET    /api/pembina/rt/:rt_id/status - Status iuran per RT (Pembina read-only)
GET    /api/pembina/rt/:rt_id/reports - Laporan detail RT (Pembina read-only)
```

#### Data Warga

```
GET    /api/residents               - List semua warga (Admin)
POST   /api/residents               - Add warga baru (Admin)
PUT    /api/residents/:id           - Edit warga (Admin)
DELETE /api/residents/:id           - Delete warga (Admin)
```

---

### 3.3.1 Role-Based Access Control (RBAC)

| Feature                  | Admin                                | Pembina                 | User                  |
| ------------------------ | ------------------------------------ | ----------------------- | --------------------- |
| **Jenis Iuran**          | Create, Read, Update, Delete         | Read Only               | Read (Own RT)         |
| **Tagihan**              | Create, Read, Update, Delete         | Read Only (All RT)      | Read (Own)            |
| **Pembayaran**           | Create, Read, Update, Delete, Verify | Read Only               | Submit, View Own      |
| **Laporan Keuangan**     | Full Access                          | Read Only (Assigned RT) | View Own RT (Limited) |
| **Data Warga**           | CRUD                                 | Read Only               | View Own              |
| **Pengumuman**           | Create, Update, Delete               | Read Only               | Read                  |
| **Kas RT**               | CRUD                                 | Read Only               | Limited View          |
| **Dashboard Monitoring** | Own RT Only                          | All Assigned RT         | Own Data Only         |

---

---

### 3.4 Database Schema (Simplified)

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'pembina', 'user') DEFAULT 'user',
  rumah_id UUID REFERENCES rumah(id),
  rt_id UUID, -- for pembina to identify which RTs they monitor
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Rumah (Houses) Table
CREATE TABLE rumah (
  id UUID PRIMARY KEY,
  nomor_rumah VARCHAR(50) UNIQUE NOT NULL,
  kepala_keluarga VARCHAR(200) NOT NULL,
  alamat TEXT,
  no_identitas VARCHAR(50),
  kontak VARCHAR(15),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Jenis Iuran (Types of Contributions)
CREATE TABLE jenis_iuran (
  id UUID PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  nominal DECIMAL(15,2) NOT NULL,
  tipe ENUM('bulanan', 'insidental') DEFAULT 'bulanan',
  jatuh_tempo INT, -- hari dalam bulan (e.g., 10)
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tagihan (Invoices)
CREATE TABLE tagihan (
  id UUID PRIMARY KEY,
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  iuran_id UUID NOT NULL REFERENCES jenis_iuran(id),
  periode VARCHAR(7), -- 'YYYY-MM'
  nominal DECIMAL(15,2) NOT NULL,
  status ENUM('belum_bayar', 'lunas', 'ditolak') DEFAULT 'belum_bayar',
  jatuh_tempo DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(rumah_id, iuran_id, periode)
);

-- Pembayaran (Payments)
CREATE TABLE pembayaran (
  id UUID PRIMARY KEY,
  tagihan_id UUID NOT NULL REFERENCES tagihan(id),
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  nominal DECIMAL(15,2) NOT NULL,
  metode ENUM('transfer_manual', 'cash') NOT NULL,
  bukti_file VARCHAR(500), -- file path for transfer
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  verified_by UUID REFERENCES users(id),
  catatan TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  verified_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Announcement
CREATE TABLE announcement (
  id UUID PRIMARY KEY,
  admin_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_file VARCHAR(500),
  posted_at TIMESTAMP DEFAULT NOW()
);

-- Kas (Finance Records)
CREATE TABLE kas (
  id UUID PRIMARY KEY,
  tipe ENUM('pemasukan', 'pengeluaran') NOT NULL,
  deskripsi VARCHAR(255) NOT NULL,
  nominal DECIMAL(15,2) NOT NULL,
  kategori VARCHAR(100),
  recorded_by UUID REFERENCES users(id),
  recorded_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

### 3.5 Authentication & Security

**Authentication Method:** JWT (JSON Web Token)

```
Login Flow:
1. User input username + password
2. Backend validate credentials
3. Jika valid → Generate JWT token (exp: 7 hari)
4. Return token ke frontend
5. Frontend simpan di localStorage
6. Setiap request ke API: include Authorization header (Bearer token)
7. Backend verify token di middleware
```

**Security Best Practices:**

- [ ] Password hashing menggunakan bcrypt (salt rounds: 10)
- [ ] JWT secret key disimpan di environment variable (.env)
- [ ] HTTPS hanya (disable HTTP di production)
- [ ] CORS configuration: hanya allow origin yang terdaftar
- [ ] Input validation & sanitization (prevent SQL Injection, XSS)
- [ ] Rate limiting pada login endpoint (max 5 attempt per 15 menit)
- [ ] File upload validation: max 5MB, whitelist format (JPG, PNG, PDF)
- [ ] Sensitive data logging disabled di production

---

### 3.6 Integration Points

| Integration         | Detail                           | Status   |
| ------------------- | -------------------------------- | -------- |
| **File Upload**     | Store bukti pembayaran di server | MVP      |
| **Email/SMS**       | Reminder jatuh tempo (future)    | Post-MVP |
| **Payment Gateway** | Integasi bank/e-wallet (future)  | Post-MVP |
| **PDF Export**      | Laporan ke PDF                   | MVP      |
| **CSV Export**      | Data export untuk spreadsheet    | MVP      |

---

## 4. RISKS & ROADMAP

### 4.1 Technical Risks

| Risk                                  | Severity              | Mitigation                                                                |
| ------------------------------------- | --------------------- | ------------------------------------------------------------------------- |
| **Database connection failures**      | High                  | Implement connection pooling, auto-reconnect logic, health check endpoint |
| **File upload max size exceeded**     | Medium                | Validate file size client-side & server-side, compress images             |
| **Token expiration handling**         | Medium                | Implement refresh token mechanism, clear UI for re-login                  |
| **Data consistency (race condition)** | Medium                | Use database transactions, unique constraints                             |
| **High concurrent users**             | Low (10 RT initially) | Monitor performance, optimize queries, cache if needed                    |

---

### 4.2 Business Risks

| Risk                             | Impact | Mitigation                                                  |
| -------------------------------- | ------ | ----------------------------------------------------------- |
| **Low user adoption**            | High   | Training session for admin, simple UX, support channel      |
| **Data privacy concern**         | High   | Clear privacy policy, secure auth, audit logs               |
| **Admin leaves before handover** | Medium | Document process, backup admin account, knowledge base      |
| **Extended timeline**            | Medium | Strict scope (MVP only), daily standup, prioritize features |

---

### 4.3 Phased Rollout

```
┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 1: MVP (Week 1)                                               │
├─────────────────────────────────────────────────────────────────────┤
│ ✓ Fitur Iuran (jenis, tagihan, pembayaran, verifikasi)             │
│ ✓ Dashboard Admin & Warga                                           │
│ ✓ Laporan basic & export CSV                                        │
│ ✓ Authentication & basic authorization                              │
│ Target: Deploy to 1-2 RT untuk testing                              │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                        Feedback & Bug Fix
                                  │
┌─────────────────────────────────▼─────────────────────────────────────┐
│ PHASE 2: Rollout + Additional Features (Week 2-3)                    │
├─────────────────────────────────────────────────────────────────────────┤
│ ✓ Deploy ke 10 RT penuh                                                │
│ ✓ Announcement feature                                                 │
│ ✓ Data Warga management                                                │
│ ✓ Training & documentation untuk admin & warga                         │
│ ✓ Email/SMS reminder setup (if budget allows)                          │
│ Target: Full rollout, all 10 RT menggunakan sistem                     │
└─────────────────────────────────────────────────────────────────────────┘
                                  │
                      Monitoring & Optimization
                                  │
┌─────────────────────────────────▼─────────────────────────────────────┐
│ PHASE 3: Enhancement (Week 4+)                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ ✓ Kas RT feature (pemasukan, pengeluaran, transparansi)               │
│ ✓ Service request feature (surat domisili, pengantar)                 │
│ ✓ Jadwal kegiatan & RSVP                                              │
│ ✓ Voting/musyawarah digital                                            │
│ ✓ Payment gateway integration (bank / e-wallet)                        │
│ ✓ Mobile app native (iOS/Android)                                      │
│ ✓ Advanced analytics & reporting                                       │
│ Target: Full-featured system, scale to more RW/district               │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 5. SUCCESS METRICS & MONITORING

### 5.1 Key Metrics to Track

| Metric                            | Target              | Measurement                               |
| --------------------------------- | ------------------- | ----------------------------------------- |
| **Payment Compliance Rate**       | ≥ 90%               | (Pembayaran Lunas / Total Tagihan) × 100% |
| **System Uptime**                 | ≥ 99%               | Monitoring tool (e.g., Uptime Robot)      |
| **Avg Payment Verification Time** | ≤ 24 hours          | (Verification Time - Submit Time)         |
| **User Login Activity**           | ≥ 80% warga / bulan | Unique logins per month / total users     |
| **Admin Task Time Reduction**     | ≥ 70%               | Compare manual vs system (hours/month)    |
| **Bug Report Response Time**      | ≤ 24 hours          | Time from report to fix deployment        |

### 5.2 Monitoring & Logging

- **Application Monitoring:** Error tracking (e.g., Sentry), performance logs
- **Database:** Query performance, backup integrity
- **User Activity:** Login, payment submission, verification actions
- **File System:** Upload success rate, storage usage

---

## 6. DELIVERY TIMELINE

| Milestone                  | Week | Deliverables                         |
| -------------------------- | ---- | ------------------------------------ |
| **Project Kickoff**        | 1    | Design review, dev environment setup |
| **Backend API Dev**        | 1-2  | All endpoints defined, basic CRUD    |
| **Frontend Dev**           | 1-2  | React components, dashboard UI       |
| **Integration & Testing**  | 2    | API-Frontend integration, QA testing |
| **Deployment (1-2 RT)**    | 2    | Deploy to staging, pilot testing     |
| **Bug Fix & Optimization** | 2-3  | Performance tuning, bug fixes        |
| **Rollout (10 RT)**        | 3    | Full deployment, admin training      |
| **Go-Live**                | 3    | System live, monitoring active       |
| **Post-Launch Support**    | 3+   | Support, feedback collection         |

---

## 7. APPENDIX

### A. Glossary

- **Iuran:** Kontribusi keuangan warga ke RT/RW
- **Tagihan:** Invoice/bill untuk pembayaran iuran
- **RT:** Rukun Tetangga (neighborhood unit)
- **RW:** Rukun Warga (larger neighborhood cluster)
- **Pembina:** Ketua RW atau pengawas yang memonitor multiple RT (read-only access)
- **Bukti Transfer:** Proof of payment (screenshot/photo)
- **Verifikasi:** Admin checking dan approval pembayaran
- **Transparansi:** Visibility of financial records to residents

### B. Assumptions

1. **Internet Connection:** Setiap RT memiliki admin dengan akses internet stabil
2. **User Device:** Warga memiliki smartphone atau bisa akses web browser
3. **Pembina Role:** Setiap RW memiliki 1 Pembina (Ketua RW) yang bertanggung jawab monitoring multiple RT dengan akses read-only
4. **Legal:** Belum ada regulasi khusus tentang sistem digital RT
5. **Data Privacy:** Warga agree dengan penggunaan data sesuai privacy policy

### C. Constraints

- **Timeline:** 1 minggu untuk MVP
- **Budget:** Limited (need to prioritize)
- **Team:** Small development team
- **Scope:** Focus on Iuran feature untuk MVP

---

**Document Approval:**

- [ ] Product Owner: **\*\***\_\_\_**\*\*** (Date: \_\_\_)
- [ ] Tech Lead: **\*\***\_\_\_**\*\*** (Date: \_\_\_)
- [ ] Project Manager: **\*\***\_\_\_**\*\*** (Date: \_\_\_)

---

**Revision History:**
| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 7 Apr 2026 | Programming Club | Initial PRD creation |
