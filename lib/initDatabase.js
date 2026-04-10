import pool from "./db";

export const initializeDatabase = async () => {
  try {
    console.log("Checking database schema...");

    // Check if users table exists
    const checkTable = await pool.query(
      `SELECT EXISTS(
        SELECT 1 FROM information_schema.tables 
        WHERE table_name = 'users'
      )`,
    );

    if (checkTable.rows[0].exists) {
      console.log("✅ Database schema already exists");
      return {
        status: "already_initialized",
        message: "Database schema already exists",
      };
    }

    console.log("📦 Creating database schema...");

    // Read and execute schema
    const schema = `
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
  role VARCHAR(20) NOT NULL DEFAULT 'user',
  rumah_id UUID,
  rt_id UUID,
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
  rt_id VARCHAR(10),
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
  tipe VARCHAR(20) NOT NULL DEFAULT 'bulanan',
  jatuh_tempo INT,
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
  periode VARCHAR(7) NOT NULL,
  nominal DECIMAL(15,2) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'belum_bayar',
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
  metode VARCHAR(30) NOT NULL,
  bukti_file VARCHAR(500),
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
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
  tipe VARCHAR(20) NOT NULL,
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
  status VARCHAR(20) DEFAULT 'belum_confirm',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- LAYANAN REQUEST (SERVICE REQUESTS)
-- =====================================================
CREATE TABLE layanan_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rumah_id UUID NOT NULL REFERENCES rumah(id),
  tipe VARCHAR(50) NOT NULL,
  deskripsi TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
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
    `;

    // Split by semicolon and execute each statement
    const statements = schema.split(";").filter((stmt) => stmt.trim());

    for (const statement of statements) {
      try {
        await pool.query(statement);
      } catch (error) {
        // Ignore "already exists" errors
        if (!error.message.includes("already exists")) {
          console.error("Error executing statement:", error.message);
        }
      }
    }

    console.log("✅ Database schema created successfully");
    return {
      status: "initialized",
      message: "Database schema created successfully",
    };
  } catch (error) {
    console.error("❌ Database initialization error:", error);
    throw error;
  }
};

export const seedInitialData = async () => {
  try {
    console.log("🌱 Checking if seed data needed...");

    // Check if admin user exists
    const adminCheck = await pool.query(
      "SELECT id FROM users WHERE role = 'admin' LIMIT 1",
    );

    if (adminCheck.rows.length > 0) {
      console.log("✅ Seed data already exists");
      return { status: "already_seeded", message: "Seed data already exists" };
    }

    console.log("📝 Creating initial seed data...");

    // Import bcryptjs for password hashing
    const bcrypt = require("bcryptjs");

    // Hash default password
    const defaultPassword = "admin123"; // Change in production!
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // Create admin user
    const adminResult = await pool.query(
      "INSERT INTO users (username, password_hash, email, name, role) VALUES ($1, $2, $3, $4, $5) RETURNING id",
      ["admin", hashedPassword, "admin@rtrw.local", "Administrator", "admin"],
    );

    const adminId = adminResult.rows[0].id;

    // Create sample houses
    const houses = [
      [
        "001",
        "Pak Ahmad",
        "Jl. Raya No. 1",
        "1234567890123456",
        "081234567890",
        "ahmad@email.com",
        "RT03/RW01",
      ],
      [
        "002",
        "Bu Siti",
        "Jl. Raya No. 2",
        "1234567890123457",
        "081234567891",
        "siti@email.com",
        "RT03/RW01",
      ],
      [
        "003",
        "Pak Budi",
        "Jl. Raya No. 3",
        "1234567890123458",
        "081234567892",
        "budi@email.com",
        "RT03/RW01",
      ],
      [
        "004",
        "Bu Dea",
        "Jl. Raya No. 4",
        "1234567890123459",
        "081234567893",
        "dea@email.com",
        "RT03/RW01",
      ],
      [
        "005",
        "Pak Eka",
        "Jl. Raya No. 5",
        "1234567890123460",
        "081234567894",
        "eka@email.com",
        "RT03/RW01",
      ],
    ];

    const rumahIds = [];
    for (const house of houses) {
      const result = await pool.query(
        "INSERT INTO rumah (nomor_rumah, kepala_keluarga, alamat, no_identitas, kontak, email, rt_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id",
        house,
      );
      rumahIds.push(result.rows[0].id);
    }

    // Create sample iuran types
    const iuranTypes = [
      ["Iuran Bulanan RT", 50000, "bulanan", 10, "Iuran untuk operasional RT"],
      ["Iuran Jaga Malam", 30000, "bulanan", 15, "Iuran untuk jaga malam"],
      ["Iuran Sampah", 20000, "bulanan", 5, "Iuran untuk pengangkutan sampah"],
      [
        "Iuran Darurat",
        100000,
        "insidental",
        null,
        "Iuran darurat untuk kebutuhan mendesak",
      ],
    ];

    const iuranIds = [];
    for (const iuran of iuranTypes) {
      const result = await pool.query(
        "INSERT INTO jenis_iuran (nama, nominal, tipe, jatuh_tempo, deskripsi) VALUES ($1, $2, $3, $4, $5) RETURNING id",
        iuran,
      );
      iuranIds.push(result.rows[0].id);
    }

    // Create sample user for house 1 (for testing)
    const userPassword = await bcrypt.hash("user123", 10);
    await pool.query(
      "INSERT INTO users (username, password_hash, email, name, role, rumah_id) VALUES ($1, $2, $3, $4, $5, $6)",
      [
        "warga1",
        userPassword,
        "warga1@email.com",
        "Pak Ahmad",
        "user",
        rumahIds[0],
      ],
    );

    // Create sample announcement
    await pool.query(
      "INSERT INTO announcement (admin_id, title, content) VALUES ($1, $2, $3)",
      [
        adminId,
        "Selamat Datang di Sistem RT/RW",
        "Sistem informasi RT/RW telah berhasil diluncurkan. Silakan daftar untuk menggunakan sistem ini. Username default untuk admin: admin, password: admin123. Silakan ubah password Anda segera setelah login pertama kali.",
      ],
    );

    console.log("✅ Seed data created successfully");
    console.log("📌 Default credentials: admin / admin123");
    console.log("📌 Sample user: warga1 / user123");

    return {
      status: "seeded",
      message: "Seed data created successfully",
      credentials: {
        admin: { username: "admin", password: "admin123" },
        user: { username: "warga1", password: "user123" },
      },
    };
  } catch (error) {
    console.error("❌ Seed data error:", error);
    throw error;
  }
};
