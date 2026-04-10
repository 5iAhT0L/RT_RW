export default function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Sistem Informasi RT/RW</h1>
      <p>Fitur Iuran & Pendukung</p>
      <p style={{ marginTop: "20px" }}>
        <a
          href="/login"
          style={{
            marginRight: "20px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Login
        </a>
        <a
          href="/register"
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          Register
        </a>
      </p>
    </div>
  );
}
