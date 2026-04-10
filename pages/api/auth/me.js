import { verifyToken } from "@/lib/jwt";
import pool from "@/lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    const user = verifyToken(token);
    if (!user) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    try {
      const result = await pool.query(
        "SELECT id, username, email, name, role, rumah_id FROM users WHERE id = $1",
        [user.id],
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const userData = result.rows[0];
      res.status(200).json({
        user: userData,
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
