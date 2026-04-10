import { initializeDatabase, seedInitialData } from "@/lib/initDatabase";

export default async function handler(req, res) {
  // Only allow GET or POST for initialization
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    console.log("🔧 Database initialization endpoint called");

    // Initialize database schema
    const schemaResult = await initializeDatabase();
    console.log("Schema result:", schemaResult);

    // Seed initial data
    const seedResult = await seedInitialData();
    console.log("Seed result:", seedResult);

    res.status(200).json({
      message: "Database initialization complete",
      schema: schemaResult,
      seed: seedResult,
    });
  } catch (error) {
    console.error("Initialization error:", error);
    res.status(500).json({
      message: "Database initialization failed",
      error: error.message,
    });
  }
}
