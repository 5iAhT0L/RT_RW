import pool from "@/lib/db";
import { hashPassword } from "@/lib/password";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { username, password, email, name } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    try {
      // Check if user already exists
      const existingUser = await pool.query(
        "SELECT id FROM users WHERE username = $1",
        [username],
      );

      if (existingUser.rows.length > 0) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const hashedPassword = await hashPassword(password);

      const result = await pool.query(
        "INSERT INTO users (username, password_hash, email, name, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, role",
        [username, hashedPassword, email || null, name || null, "user"],
      );

      const newUser = result.rows[0];

      res.status(201).json({
        message: "User registered successfully",
        user: {
          id: newUser.id,
          username: newUser.username,
          role: newUser.role,
        },
      });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
