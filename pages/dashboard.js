import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tagihan, setTagihan] = useState([]);
  const [pembayaran, setPembayaran] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(storedUser));
    fetchData(token);
  }, [router]);

  const fetchData = async (token) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };

      // Fetch tagihan
      const tagihanRes = await axios.get("/api/iuran/tagihan", { headers });
      setTagihan(tagihanRes.data.data || []);

      // Fetch pembayaran
      const pembayaranRes = await axios.get("/api/pembayaran", { headers });
      setPembayaran(pembayaranRes.data.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h1>Dashboard</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {user && (
        <div
          style={{
            marginBottom: "30px",
            padding: "15px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
          }}
        >
          <p>
            <strong>Selamat datang, {user.username}!</strong>
          </p>
          <p>Role: {user.role.toUpperCase()}</p>
        </div>
      )}

      {user?.role === "user" && (
        <>
          <h2>Tagihan Saya</h2>
          {tagihan.length > 0 ? (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginBottom: "30px",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f0f0f0" }}>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Periode
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Iuran
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "right",
                    }}
                  >
                    Nominal
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {tagihan.map((t) => (
                  <tr key={t.id}>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {t.periode}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {t.iuran_nama}
                    </td>
                    <td
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "right",
                      }}
                    >
                      Rp {Number(t.nominal).toLocaleString("id-ID")}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      <span
                        style={{
                          padding: "5px 10px",
                          backgroundColor:
                            t.status === "lunas"
                              ? "#28a745"
                              : t.status === "belum_bayar"
                                ? "#ffc107"
                                : "#dc3545",
                          color: "white",
                          borderRadius: "3px",
                        }}
                      >
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Tidak ada tagihan</p>
          )}

          <h2>Riwayat Pembayaran</h2>
          {pembayaran.length > 0 ? (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f0f0f0" }}>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Periode
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Iuran
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "right",
                    }}
                  >
                    Nominal
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Metode
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {pembayaran.map((p) => (
                  <tr key={p.id}>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {p.periode}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {p.iuran_nama}
                    </td>
                    <td
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        textAlign: "right",
                      }}
                    >
                      Rp {Number(p.nominal).toLocaleString("id-ID")}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      {p.metode}
                    </td>
                    <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                      <span
                        style={{
                          padding: "5px 10px",
                          backgroundColor:
                            p.status === "approved"
                              ? "#28a745"
                              : p.status === "pending"
                                ? "#ffc107"
                                : "#dc3545",
                          color: "white",
                          borderRadius: "3px",
                        }}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Tidak ada riwayat pembayaran</p>
          )}
        </>
      )}

      {user?.role === "admin" && (
        <>
          <h2>Admin Dashboard</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "15px",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                padding: "15px",
                backgroundColor: "#007bff",
                color: "white",
                borderRadius: "5px",
              }}
            >
              <p>Total Tagihan</p>
              <h3>{tagihan.length}</h3>
            </div>
            <div
              style={{
                padding: "15px",
                backgroundColor: "#28a745",
                color: "white",
                borderRadius: "5px",
              }}
            >
              <p>Pembayaran Lunas</p>
              <h3>{tagihan.filter((t) => t.status === "lunas").length}</h3>
            </div>
            <div
              style={{
                padding: "15px",
                backgroundColor: "#ffc107",
                color: "white",
                borderRadius: "5px",
              }}
            >
              <p>Belum Bayar</p>
              <h3>
                {tagihan.filter((t) => t.status === "belum_bayar").length}
              </h3>
            </div>
            <div
              style={{
                padding: "15px",
                backgroundColor: "#17a2b8",
                color: "white",
                borderRadius: "5px",
              }}
            >
              <p>Pembayaran Pending</p>
              <h3>{pembayaran.filter((p) => p.status === "pending").length}</h3>
            </div>
          </div>

          <h3>Pembayaran Pending untuk Verifikasi</h3>
          {pembayaran.filter((p) => p.status === "pending").length > 0 ? (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f0f0f0" }}>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    No Rumah
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Nama
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "right",
                    }}
                  >
                    Nominal
                  </th>
                  <th
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "left",
                    }}
                  >
                    Metode
                  </th>
                </tr>
              </thead>
              <tbody>
                {pembayaran
                  .filter((p) => p.status === "pending")
                  .map((p) => (
                    <tr key={p.id}>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        {p.nomor_rumah}
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        {p.kepala_keluarga}
                      </td>
                      <td
                        style={{
                          padding: "10px",
                          border: "1px solid #ddd",
                          textAlign: "right",
                        }}
                      >
                        Rp {Number(p.nominal).toLocaleString("id-ID")}
                      </td>
                      <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                        {p.metode}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : (
            <p>Tidak ada pembayaran pending</p>
          )}
        </>
      )}
    </div>
  );
}
