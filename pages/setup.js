import { useEffect, useState } from "react";
import axios from "axios";

export default function Setup() {
  const [status, setStatus] = useState("checking");
  const [schemaStatus, setSchemaStatus] = useState(null);
  const [seedStatus, setSeedStatus] = useState(null);
  const [error, setError] = useState(null);
  const [credentials, setCredentials] = useState(null);

  useEffect(() => {
    checkAndInitialize();
  }, []);

  const checkAndInitialize = async () => {
    try {
      setStatus("initializing");
      const response = await axios.get("/api/init");

      setSchemaStatus(response.data.schema);
      setSeedStatus(response.data.seed);
      setCredentials(response.data.seed?.credentials);
      setStatus("complete");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setStatus("error");
    }
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "50px auto",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >
      <h1>🚀 RT/RW System - Setup</h1>

      {status === "checking" && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>⏳ Checking database...</p>
        </div>
      )}

      {status === "initializing" && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>🔄 Initializing database...</p>
        </div>
      )}

      {status === "complete" && (
        <div
          style={{
            padding: "20px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
          }}
        >
          <h2>✅ Setup Complete!</h2>

          {/* Schema Status */}
          <div style={{ marginBottom: "30px" }}>
            <h3>Database Schema</h3>
            <p>
              Status:{" "}
              <span
                style={{
                  backgroundColor:
                    schemaStatus?.status === "initialized"
                      ? "#28a745"
                      : "#ffc107",
                  color: "white",
                  padding: "5px 10px",
                  borderRadius: "3px",
                }}
              >
                {schemaStatus?.status === "initialized"
                  ? "✅ Created"
                  : "✅ Already Exists"}
              </span>
            </p>
            <p>{schemaStatus?.message}</p>
          </div>

          {/* Seed Data Status */}
          <div style={{ marginBottom: "30px" }}>
            <h3>Sample Data</h3>
            <p>
              Status:{" "}
              <span
                style={{
                  backgroundColor:
                    seedStatus?.status === "seeded" ? "#28a745" : "#ffc107",
                  color: "white",
                  padding: "5px 10px",
                  borderRadius: "3px",
                }}
              >
                {seedStatus?.status === "seeded"
                  ? "✅ Created"
                  : "✅ Already Exists"}
              </span>
            </p>
            <p>{seedStatus?.message}</p>
          </div>

          {/* Credentials */}
          {credentials && (
            <div
              style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "5px",
                marginBottom: "30px",
                border: "2px solid #dc3545",
              }}
            >
              <h3 style={{ color: "#dc3545" }}>🔐 Default Credentials</h3>
              <p>
                <strong>⚠️ IMPORTANT:</strong> Change these credentials
                immediately after first login!
              </p>

              <div
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "3px",
                }}
              >
                <h4>Admin Account</h4>
                <p>
                  <strong>Username:</strong>{" "}
                  <code>{credentials.admin.username}</code>
                </p>
                <p>
                  <strong>Password:</strong>{" "}
                  <code>{credentials.admin.password}</code>
                </p>
              </div>

              <div
                style={{
                  marginTop: "15px",
                  padding: "15px",
                  backgroundColor: "#f9f9f9",
                  borderRadius: "3px",
                }}
              >
                <h4>Sample User Account (Warga)</h4>
                <p>
                  <strong>Username:</strong>{" "}
                  <code>{credentials.user.username}</code>
                </p>
                <p>
                  <strong>Password:</strong>{" "}
                  <code>{credentials.user.password}</code>
                </p>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div
            style={{
              backgroundColor: "#e7f3ff",
              padding: "20px",
              borderRadius: "5px",
              marginBottom: "30px",
            }}
          >
            <h3>📋 Next Steps</h3>
            <ol>
              <li>Click button below to go to Login page</li>
              <li>Login with admin credentials</li>
              <li>Create jenis iuran (contribution types)</li>
              <li>Generate tagihan for your RT</li>
              <li>Test with sample user account</li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
            }}
          >
            <a
              href="/login"
              style={{
                padding: "15px",
                backgroundColor: "#007bff",
                color: "white",
                textDecoration: "none",
                borderRadius: "5px",
                textAlign: "center",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              🔐 Go to Login
            </a>
            <a
              href="/dashboard"
              style={{
                padding: "15px",
                backgroundColor: "#28a745",
                color: "white",
                textDecoration: "none",
                borderRadius: "5px",
                textAlign: "center",
                fontSize: "16px",
                fontWeight: "bold",
              }}
            >
              📊 Go to Dashboard
            </a>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          style={{
            padding: "20px",
            backgroundColor: "#f8d7da",
            border: "1px solid #f5c6cb",
            borderRadius: "5px",
            color: "#721c24",
          }}
        >
          <h2>❌ Initialization Error</h2>
          <p>
            <strong>Error:</strong> {error}
          </p>
          <p style={{ marginTop: "15px" }}>
            <strong>Troubleshooting:</strong>
          </p>
          <ul>
            <li>Check if DATABASE_URL is set correctly in .env.local</li>
            <li>Verify PostgreSQL database exists and is accessible</li>
            <li>Ensure network connection to database is working</li>
            <li>Check browser console for more details</li>
          </ul>
          <button
            onClick={checkAndInitialize}
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* Info Box */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#e3f2fd",
          borderRadius: "5px",
          borderLeft: "4px solid #2196F3",
        }}
      >
        <h4>ℹ️ About Auto-Initialization</h4>
        <p>
          This system automatically creates the database schema and sample data
          when first accessed. This setup page is shown for convenience - the
          initialization happens automatically in the background.
        </p>
        <p>
          <strong>Tables created:</strong> Users, Rumah, Jenis Iuran, Tagihan,
          Pembayaran, Announcement, Kas, Kegiatan, RSVP, Layanan Request, Voting
        </p>
        <p>
          <strong>Sample data included:</strong> 1 admin user, 5 sample houses,
          4 sample contribution types
        </p>
      </div>
    </div>
  );
}
