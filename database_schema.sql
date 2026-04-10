-- RT/RW Information System - Database Schema
-- PostgreSQL (Neon)

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(120) UNIQUE,
  role VARCHAR(20) NOT NULL DEFAULT 'user', -- 'admin', 'pembina', 'user'
  rumah_id UUID,
  rt_id UUID, -- for pembina to know which RT they monitor
  name VARCHAR(200),
  phone VARCHAR(15),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- RUMAH (HOUSES) TABLE
-- =====================================================
CREATE TABLE rumah (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nomor_rumah VARCHAR(50) NOT NULL,
  kepala_keluarga VARCHAR(200) NOT NULL,
  alamat TEXT,
  no_identitas VARCHAR(50),
  kontak VARCHAR(15),
  email VARCHAR(120),
  rt_id VARCHAR(10), -- e.g., 'RT03/RW01'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(nomor_rumah)
);

-- =====================================================
-- JENIS IURAN (TYPES OF CONTRIBUTIONS)
-- =====================================================
CREATE TABLE jenis_iuran (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nama VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  nominal DECIMAL(15,2) NOT NULL,
  tipe VARCHAR(20) NOT NULL DEFAULT 'bulanan', -- 'bulanan', 'insidental'
  jatuh_tempo INT, -- hari dalam bulan (1-31), e.g., 10
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TAGIHAN (INVOICES)
-- =====================================================
CREATE TABLE tagihan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rumah_id UUID NOT NULL REFERENCES rumah(id) ON DELETE CASCADE,
  iuran_id UUID NOT NULL REFERENCES jenis_iuran(id),
  periode VARCHAR(7) NOT NULL, -- 'YYYY-MM'
  nominal DECIMAL(15,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'belum_bayar', -- 'belum_bayar', 'lunas', 'ditolak'
  jatuh_tempo DATE,
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(rumah_id, iuran_id, periode)
);

-- =====================================================
-- PEMBAYARAN (PAYMENTS)
-- =====================================================
CREATE TABLE pembayaran (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tagihan_id UUID NOT NULL REFERENCES tagihan(id) ON DELETE CASCADE,
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  nominal DECIMAL(15,2) NOT NULL,
  metode VARCHAR(30) NOT NULL, -- 'transfer_manual', 'cash'
  bukti_file VARCHAR(500), -- file path/URL for transfer proof
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected'
  verified_by UUID REFERENCES users(id),
  catatan TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  verified_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- ANNOUNCEMENT
-- =====================================================
CREATE TABLE announcement (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_file VARCHAR(500),
  posted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- KAS (FINANCE RECORDS)
-- =====================================================
CREATE TABLE kas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipe VARCHAR(20) NOT NULL, -- 'pemasukan', 'pengeluaran'
  deskripsi VARCHAR(255) NOT NULL,
  nominal DECIMAL(15,2) NOT NULL,
  kategori VARCHAR(100),
  recorded_by UUID REFERENCES users(id),
  recorded_date DATE DEFAULT CURRENT_DATE,
  bukti_file VARCHAR(500),
  catatan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- KEGIATAN (ACTIVITIES)
-- =====================================================
CREATE TABLE kegiatan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id),
  nama VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  tanggal DATE NOT NULL,
  jam_mulai TIME,
  jam_selesai TIME,
  lokasi VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- RSVP (ACTIVITY PARTICIPATION)
-- =====================================================
CREATE TABLE rsvp (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kegiatan_id UUID NOT NULL REFERENCES kegiatan(id) ON DELETE CASCADE,
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  status VARCHAR(20) DEFAULT 'belum_confirm', -- 'belum_confirm', 'hadir', 'tidak_hadir'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- LAYANAN REQUEST (SERVICE REQUESTS)
-- =====================================================
CREATE TABLE layanan_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  tipe VARCHAR(50) NOT NULL, -- 'domisili', 'pengantar', 'lainnya'
  deskripsi TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'proses', 'selesai'
  file_surat VARCHAR(500),
  catatan TEXT,
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- =====================================================
-- VOTING
-- =====================================================
CREATE TABLE voting (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID NOT NULL REFERENCES users(id),
  pertanyaan VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  deadline TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- VOTING OPTIONS & VOTES
-- =====================================================
CREATE TABLE voting_opsi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  voting_id UUID NOT NULL REFERENCES voting(id) ON DELETE CASCADE,
  opsi VARCHAR(255) NOT NULL
);

CREATE TABLE voting_suara (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  voting_id UUID NOT NULL REFERENCES voting(id) ON DELETE CASCADE,
  opsi_id UUID NOT NULL REFERENCES voting_opsi(id),
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(voting_id, rumah_id)
);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_rumah_id ON users(rumah_id);
CREATE INDEX idx_rumah_rt_id ON rumah(rt_id);
CREATE INDEX idx_tagihan_rumah_id ON tagihan(rumah_id);
CREATE INDEX idx_tagihan_status ON tagihan(status);
CREATE INDEX idx_tagihan_periode ON tagihan(periode);
CREATE INDEX idx_pembayaran_tagihan_id ON pembayaran(tagihan_id);
CREATE INDEX idx_pembayaran_status ON pembayaran(status);
CREATE INDEX idx_pembayaran_rumah_id ON pembayaran(rumah_id);
CREATE INDEX idx_kas_tipe ON kas(tipe);
CREATE INDEX idx_kas_recorded_date ON kas(recorded_date);
