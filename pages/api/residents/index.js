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
        .json({ message: "Only admin can manage residents" });
    }

    if (req.method === "GET") {
      const result = await pool.query(
        "SELECT id, nomor_rumah, kepala_keluarga, alamat, no_identitas, kontak, email, rt_id FROM rumah ORDER BY nomor_rumah ASC",
      );

      return res.status(200).json({
        data: result.rows,
      });
    }

    if (req.method === "POST") {
      const {
        nomor_rumah,
        kepala_keluarga,
        alamat,
        no_identitas,
        kontak,
        email,
        rt_id,
      } = req.body;

      if (!nomor_rumah || !kepala_keluarga) {
        return res
          .status(400)
          .json({ message: "nomor_rumah and kepala_keluarga are required" });
      }

      const result = await pool.query(
        "INSERT INTO rumah (nomor_rumah, kepala_keluarga, alamat, no_identitas, kontak, email, rt_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, nomor_rumah, kepala_keluarga",
        [
          nomor_rumah,
          kepala_keluarga,
          alamat || null,
          no_identitas || null,
          kontak || null,
          email || null,
          rt_id || null,
        ],
      );

      return res.status(201).json({
        message: "Resident added successfully",
        data: result.rows[0],
      });
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Residents error:", error);
    if (error.code === "23505") {
      return res.status(400).json({ message: "nomor_rumah already exists" });
    }
    res.status(500).json({ message: "Internal server error" });
  }
}
