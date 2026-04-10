import pool from "@/lib/db";
import { verifyToken } from "@/lib/jwt";

const authenticateToken = (req) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return null;
  return verifyToken(token);
};

export default async function handler(req, res) {
  try {
    const user = authenticateToken(req);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.method === "GET") {
      // Get pembayaran list
      const { status, rumah_id } = req.query;

      let query = `
        SELECT 
          p.id, p.tagihan_id, p.rumah_id, r.nomor_rumah, r.kepala_keluarga,
          p.nominal, p.metode, p.status, p.submitted_at, p.verified_at,
          t.periode, j.nama as iuran_nama
        FROM pembayaran p
        JOIN rumah r ON p.rumah_id = r.id
        JOIN tagihan t ON p.tagihan_id = t.id
        JOIN jenis_iuran j ON t.iuran_id = j.id
        WHERE 1=1
      `;
      const params = [];
      let paramCount = 0;

      // Filter by role
      if (user.role === "user") {
        paramCount++;
        query += ` AND p.rumah_id = $${paramCount}`;
        params.push(user.rumah_id);
      } else if (user.role === "admin") {
        // Admin can filter by status and rumah
        if (status) {
          paramCount++;
          query += ` AND p.status = $${paramCount}`;
          params.push(status);
        }

        if (rumah_id) {
          paramCount++;
          query += ` AND p.rumah_id = $${paramCount}`;
          params.push(rumah_id);
        }
      }

      query += " ORDER BY p.submitted_at DESC";

      const result = await pool.query(query, params);
      return res.status(200).json({ data: result.rows });
    }

    if (req.method === "POST") {
      // Submit pembayaran (user)
      if (user.role !== "user") {
        return res
          .status(403)
          .json({ message: "Only users can submit payment" });
      }

      const { tagihan_id, metode, bukti_file } = req.body;

      if (!tagihan_id || !metode) {
        return res
          .status(400)
          .json({ message: "tagihan_id and metode are required" });
      }

      if (!["transfer_manual", "cash"].includes(metode)) {
        return res
          .status(400)
          .json({ message: 'metode harus "transfer_manual" atau "cash"' });
      }

      // Get tagihan and nominal
      const tagihanResult = await pool.query(
        "SELECT id, rumah_id, nominal FROM tagihan WHERE id = $1",
        [tagihan_id],
      );

      if (tagihanResult.rows.length === 0) {
        return res.status(404).json({ message: "Tagihan not found" });
      }

      const tagihan = tagihanResult.rows[0];

      if (tagihan.rumah_id !== user.rumah_id) {
        return res
          .status(403)
          .json({ message: "Cannot submit payment for other house" });
      }

      // Insert pembayaran
      const result = await pool.query(
        "INSERT INTO pembayaran (tagihan_id, rumah_id, nominal, metode, bukti_file, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, status, submitted_at",
        [
          tagihan_id,
          tagihan.rumah_id,
          tagihan.nominal,
          metode,
          bukti_file || null,
          "pending",
        ],
      );

      return res.status(201).json({
        message: "Pembayaran submitted successfully",
        data: result.rows[0],
      });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Pembayaran error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
