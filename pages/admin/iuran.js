import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function AdminIuran() {
  const [iuranList, setIuranList] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newIuran, setNewIuran] = useState({
    nama: "",
    nominal: "",
    tipe: "bulanan",
    jatuh_tempo: 10,
    deskripsi: "",
  });
  const [tagihan, setTagihan] = useState({ periode: "", iuran_id: "" });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (!token || user.role !== "admin") {
      router.push("/login");
      return;
    }

    fetchData(token);
  }, [router]);

  const fetchData = async (token) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const iuranRes = await axios.get("/api/iuran/jenis", { headers });
      setIuranList(iuranRes.data.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateIuran = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      await axios.post(
        "/api/iuran/jenis",
        {
          ...newIuran,
          nominal: parseFloat(newIuran.nominal),
          jatuh_tempo: parseInt(newIuran.jatuh_tempo),
        },
        { headers },
      );

      alert("Iuran created successfully");
      setNewIuran({
        nama: "",
        nominal: "",
        tipe: "bulanan",
        jatuh_tempo: 10,
        deskripsi: "",
      });
      fetchData(token);
    } catch (error) {
      alert(
        "Error: " + (error.response?.data?.message || "Failed to create iuran"),
      );
    }
  };

  const handleGenerateTagihan = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const response = await axios.post("/api/iuran/tagihan", tagihan, {
        headers,
      });
      alert(`Success: ${response.data.message}`);
      setTagihan({ periode: "", iuran_id: "" });
    } catch (error) {
      alert(
        "Error: " +
          (error.response?.data?.message || "Failed to generate tagihan"),
      );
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
        <h1>Admin - Manajemen Iuran</h1>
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

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}
      >
        {/* Create Iuran */}
        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "5px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Buat Jenis Iuran</h2>
          <form onSubmit={handleCreateIuran}>
            <div style={{ marginBottom: "15px" }}>
              <label>Nama Iuran</label>
              <input
                type="text"
                value={newIuran.nama}
                onChange={(e) =>
                  setNewIuran({ ...newIuran, nama: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Nominal</label>
              <input
                type="number"
                value={newIuran.nominal}
                onChange={(e) =>
                  setNewIuran({ ...newIuran, nominal: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Tipe</label>
              <select
                value={newIuran.tipe}
                onChange={(e) =>
                  setNewIuran({ ...newIuran, tipe: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
              >
                <option value="bulanan">Bulanan</option>
                <option value="insidental">Insidental</option>
              </select>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Jatuh Tempo (Hari dalam bulan)</label>
              <input
                type="number"
                min="1"
                max="31"
                value={newIuran.jatuh_tempo}
                onChange={(e) =>
                  setNewIuran({ ...newIuran, jatuh_tempo: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Deskripsi</label>
              <textarea
                value={newIuran.deskripsi}
                onChange={(e) =>
                  setNewIuran({ ...newIuran, deskripsi: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                  minHeight: "80px",
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Buat Iuran
            </button>
          </form>
        </div>

        {/* Generate Tagihan */}
        <div
          style={{
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "5px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h2>Generate Tagihan</h2>
          <form onSubmit={handleGenerateTagihan}>
            <div style={{ marginBottom: "15px" }}>
              <label>Periode (YYYY-MM)</label>
              <input
                type="text"
                placeholder="2024-04"
                value={tagihan.periode}
                onChange={(e) =>
                  setTagihan({ ...tagihan, periode: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
                required
              />
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Jenis Iuran (Kosongkan untuk semua)</label>
              <select
                value={tagihan.iuran_id}
                onChange={(e) =>
                  setTagihan({ ...tagihan, iuran_id: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "8px",
                  marginTop: "5px",
                  boxSizing: "border-box",
                }}
              >
                <option value="">- Semua Iuran -</option>
                {iuranList.map((iuran) => (
                  <option key={iuran.id} value={iuran.id}>
                    {iuran.nama} (Rp{" "}
                    {Number(iuran.nominal).toLocaleString("id-ID")})
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Generate Tagihan
            </button>
          </form>
        </div>
      </div>

      {/* Iuran List */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "5px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Daftar Jenis Iuran</h2>
        {iuranList.length > 0 ? (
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
                  Tipe
                </th>
                <th
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                    textAlign: "left",
                  }}
                >
                  Jatuh Tempo
                </th>
              </tr>
            </thead>
            <tbody>
              {iuranList.map((iuran) => (
                <tr key={iuran.id}>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {iuran.nama}
                  </td>
                  <td
                    style={{
                      padding: "10px",
                      border: "1px solid #ddd",
                      textAlign: "right",
                    }}
                  >
                    Rp {Number(iuran.nominal).toLocaleString("id-ID")}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {iuran.tipe}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    Tgl {iuran.jatuh_tempo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No iuran types created yet</p>
        )}
      </div>
    </div>
  );
}
