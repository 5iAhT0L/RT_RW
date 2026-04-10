import pool from "@/lib/db";
import { verifyToken } from "@/lib/jwt";

const authenticateToken = (req) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return null;
  return verifyToken(token);
};

const authorizeAdmin = (user) => {
  return user && user.role === "admin";
};

export default async function handler(req, res) {
  try {
    const user = authenticateToken(req);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (req.method === "GET") {
      // Get all jenis iuran
      const result = await pool.query(
        "SELECT id, nama, deskripsi, nominal, tipe, jatuh_tempo, is_active, created_at FROM jenis_iuran WHERE is_active = true ORDER BY created_at DESC",
      );

      return res.status(200).json({
        data: result.rows,
      });
    }

    if (req.method === "POST") {
      // Create new jenis iuran (admin only)
      if (!authorizeAdmin(user)) {
        return res.status(403).json({ message: "Only admin can create iuran" });
      }

      const { nama, deskripsi, nominal, tipe, jatuh_tempo } = req.body;

      // Validation
      if (!nama || !nominal || !tipe) {
        return res
          .status(400)
          .json({ message: "nama, nominal, and tipe are required" });
      }

      if (nominal <= 0) {
        return res.status(400).json({ message: "Nominal harus lebih dari 0" });
      }

      if (!["bulanan", "insidental"].includes(tipe)) {
        return res
          .status(400)
          .json({ message: 'tipe harus "bulanan" atau "insidental"' });
      }

      const result = await pool.query(
        "INSERT INTO jenis_iuran (nama, deskripsi, nominal, tipe, jatuh_tempo) VALUES ($1, $2, $3, $4, $5) RETURNING id, nama, nominal, tipe, jatuh_tempo",
        [nama, deskripsi || null, nominal, tipe, jatuh_tempo || null],
      );

      return res.status(201).json({
        message: "Jenis iuran created successfully",
        data: result.rows[0],
      });
    }

    if (req.method === "PUT") {
      // Update jenis iuran (admin only)
      if (!authorizeAdmin(user)) {
        return res.status(403).json({ message: "Only admin can update iuran" });
      }

      const { id } = req.query;
      const { nama, deskripsi, nominal, tipe, jatuh_tempo } = req.body;

      if (!id) {
        return res.status(400).json({ message: "ID is required" });
      }

      const result = await pool.query(
        "UPDATE jenis_iuran SET nama = COALESCE($1, nama), deskripsi = COALESCE($2, deskripsi), nominal = COALESCE($3, nominal), tipe = COALESCE($4, tipe), jatuh_tempo = COALESCE($5, jatuh_tempo), updated_at = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *",
        [nama, deskripsi, nominal, tipe, jatuh_tempo, id],
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Jenis iuran not found" });
      }

      return res.status(200).json({
        message: "Jenis iuran updated successfully",
        data: result.rows[0],
      });
    }

    if (req.method === "DELETE") {
      // Soft delete jenis iuran (admin only)
      if (!authorizeAdmin(user)) {
        return res.status(403).json({ message: "Only admin can delete iuran" });
      }

      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ message: "ID is required" });
      }

      const result = await pool.query(
        "UPDATE jenis_iuran SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id",
        [id],
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Jenis iuran not found" });
      }

      return res.status(200).json({
        message: "Jenis iuran deleted successfully",
      });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Jenis iuran error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
