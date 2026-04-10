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
      return res
        .status(403)
        .json({ message: "Only admin can verify payments" });
    }

    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }

    if (req.method === "PUT") {
      const { action, catatan } = req.body;

      if (!["approve", "reject"].includes(action)) {
        return res
          .status(400)
          .json({ message: 'action harus "approve" atau "reject"' });
      }

      // Get pembayaran
      const pembayaranResult = await pool.query(
        "SELECT id, tagihan_id, rumah_id FROM pembayaran WHERE id = $1",
        [id],
      );

      if (pembayaranResult.rows.length === 0) {
        return res.status(404).json({ message: "Pembayaran not found" });
      }

      const pembayaran = pembayaranResult.rows[0];

      if (action === "approve") {
        // Update pembayaran status
        const updateResult = await pool.query(
          "UPDATE pembayaran SET status = $1, verified_by = $2, verified_at = CURRENT_TIMESTAMP, catatan = $3 WHERE id = $4 RETURNING id, status",
          ["approved", user.id, catatan || null, id],
        );

        // Update tagihan status
        await pool.query(
          "UPDATE tagihan SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2",
          ["lunas", pembayaran.tagihan_id],
        );

        return res.status(200).json({
          message: "Pembayaran approved",
          data: updateResult.rows[0],
        });
      } else {
        // Reject pembayaran
        const updateResult = await pool.query(
          "UPDATE pembayaran SET status = $1, verified_by = $2, verified_at = CURRENT_TIMESTAMP, catatan = $3 WHERE id = $4 RETURNING id, status",
          ["rejected", user.id, catatan || null, id],
        );

        return res.status(200).json({
          message: "Pembayaran rejected",
          data: updateResult.rows[0],
        });
      }
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
