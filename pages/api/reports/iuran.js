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

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can view reports" });
    }

    const { periode } = req.query;

    if (req.method === "GET") {
      // Get iuran summary report
      let query = `
        SELECT 
          t.periode,
          COUNT(DISTINCT t.rumah_id) as total_warga,
          COUNT(CASE WHEN t.status = 'lunas' THEN 1 END) as lunas,
          COUNT(CASE WHEN t.status = 'belum_bayar' THEN 1 END) as belum_bayar,
          SUM(CASE WHEN t.status = 'lunas' THEN t.nominal ELSE 0 END) as total_diterima,
          SUM(CASE WHEN t.status = 'belum_bayar' THEN t.nominal ELSE 0 END) as total_belum
        FROM tagihan t
        WHERE 1=1
      `;
      const params = [];
      let paramCount = 0;

      if (periode) {
        paramCount++;
        query += ` AND t.periode = $${paramCount}`;
        params.push(periode);
      }

      query += " GROUP BY t.periode ORDER BY t.periode DESC";

      const result = await pool.query(query, params);

      // Get detailed status by warga
      let detailQuery = `
        SELECT 
          r.id, r.nomor_rumah, r.kepala_keluarga, r.kontak,
          COUNT(t.id) as total_tagihan,
          COUNT(CASE WHEN t.status = 'lunas' THEN 1 END) as lunas,
          SUM(CASE WHEN t.status = 'lunas' THEN t.nominal ELSE 0 END) as total_lunas,
          SUM(CASE WHEN t.status = 'belum_bayar' THEN t.nominal ELSE 0 END) as total_belum
        FROM rumah r
        LEFT JOIN tagihan t ON r.id = t.rumah_id
      `;
      const detailParams = [];
      let detailParamCount = 0;

      if (periode) {
        detailParamCount++;
        detailQuery += ` WHERE t.periode = $${detailParamCount}`;
        detailParams.push(periode);
      }

      detailQuery += " GROUP BY r.id ORDER BY r.nomor_rumah ASC";

      const detailResult = await pool.query(detailQuery, detailParams);

      return res.status(200).json({
        summary: result.rows,
        details: detailResult.rows,
      });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Reports error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
