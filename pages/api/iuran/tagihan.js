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
      const { periode, rumah_id, status } = req.query;

      let query =
        "SELECT t.id, t.rumah_id, r.nomor_rumah, r.kepala_keluarga, t.iuran_id, j.nama as iuran_nama, t.periode, t.nominal, t.status, t.jatuh_tempo, t.created_at FROM tagihan t JOIN rumah r ON t.rumah_id = r.id JOIN jenis_iuran j ON t.iuran_id = j.id WHERE 1=1";
      const params = [];
      let paramCount = 0;

      // Filter berdasarkan role
      if (user.role === "user") {
        paramCount++;
        query += ` AND t.rumah_id = $${paramCount}`;
        params.push(user.rumah_id);
      }

      // Filter by periode
      if (periode) {
        paramCount++;
        query += ` AND t.periode = $${paramCount}`;
        params.push(periode);
      }

      // Filter by rumah_id (admin)
      if (rumah_id && user.role === "admin") {
        paramCount++;
        query += ` AND t.rumah_id = $${paramCount}`;
        params.push(rumah_id);
      }

      // Filter by status
      if (status) {
        paramCount++;
        query += ` AND t.status = $${paramCount}`;
        params.push(status);
      }

      query += " ORDER BY t.periode DESC, t.created_at DESC";

      const result = await pool.query(query, params);

      return res.status(200).json({
        data: result.rows,
      });
    }

    if (req.method === "POST") {
      // Generate tagihan for specific periode (admin only)
      if (user.role !== "admin") {
        return res
          .status(403)
          .json({ message: "Only admin can generate tagihan" });
      }

      const { periode, iuran_id, rumah_id } = req.body;

      if (!periode) {
        return res
          .status(400)
          .json({ message: "periode is required (format: YYYY-MM)" });
      }

      let query = "SELECT id, nominal FROM jenis_iuran WHERE is_active = true";
      const params = [];

      if (iuran_id) {
        params.push(iuran_id);
        query += ` AND id = $${params.length}`;
      }

      const iuranResult = await pool.query(query, params);

      if (iuranResult.rows.length === 0) {
        return res.status(404).json({ message: "No active iuran found" });
      }

      // Get rumah to generate tagihan for
      let rumahQuery = "SELECT id FROM rumah";
      let rumahParams = [];

      if (rumah_id) {
        rumahParams.push(rumah_id);
        rumahQuery += ` WHERE id = $${rumahParams.length}`;
      }

      const rumahResult = await pool.query(rumahQuery, rumahParams);

      if (rumahResult.rows.length === 0) {
        return res.status(404).json({ message: "No houses found" });
      }

      const createdTagihan = [];

      for (const rumahRow of rumahResult.rows) {
        for (const iuranRow of iuranResult.rows) {
          const jatuhTempo = new Date();
          jatuhTempo.setHours(23, 59, 59, 999);

          try {
            const insertResult = await pool.query(
              "INSERT INTO tagihan (rumah_id, iuran_id, periode, nominal, jatuh_tempo, status) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (rumah_id, iuran_id, periode) DO NOTHING RETURNING id, nominal",
              [
                rumahRow.id,
                iuranRow.id,
                periode,
                iuranRow.nominal,
                jatuhTempo,
                "belum_bayar",
              ],
            );

            if (insertResult.rows.length > 0) {
              createdTagihan.push(insertResult.rows[0]);
            }
          } catch (error) {
            console.error("Error creating tagihan:", error);
          }
        }
      }

      return res.status(201).json({
        message: `${createdTagihan.length} tagihan generated`,
        data: createdTagihan,
      });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Tagihan error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
