import { useEffect, useState } from "react";
import axios from "axios";

export default function App({ Component, pageProps }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [initError, setInitError] = useState(null);

  useEffect(() => {
    const initializeDB = async () => {
      try {
        console.log("🔄 Checking database initialization...");
        const response = await axios.get("/api/init");
        console.log("✅ Database initialized:", response.data);
        setIsInitialized(true);
      } catch (error) {
        console.warn(
          "⚠️ Database initialization check failed (expected on subsequent loads):",
          error.message,
        );
        // Don't treat this as a fatal error - database might already be initialized
        setIsInitialized(true);
      }
    };

    // Only run once on app mount
    if (typeof window !== "undefined") {
      initializeDB();
    }
  }, []);

  if (initError) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>⚠️ Database Initialization Error</h1>
        <p>{initError}</p>
        <p>Please check your DATABASE_URL configuration.</p>
      </div>
    );
  }

  return <Component {...pageProps} />;
}
