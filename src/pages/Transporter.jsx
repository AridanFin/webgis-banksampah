import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Map from "../components/Map";

//
const C = {
  primary: "#334155",
  primaryLight: "#f8fafc",
  primaryMid: "#64748b",

  accent: "#475569",
  accentLight: "#e2e8f0",

  success: "#16a34a",
  successBg: "#dcfce7",

  warning: "#ea580c",
  warningBg: "#ffedd5",

  danger: "#dc2626",
  dangerBg: "#fee2e2",

  info: "#2563eb",
  infoBg: "#dbeafe",

  text: "#0f172a",
  textMid: "#64748b",
  textLight: "#94a3b8",

  border: "#e2e8f0",
  bg: "#f8fafc",
  surface: "#ffffff",
};

const injectStyles = () => {
  if (document.getElementById("transporter-styles")) return;
  const style = document.createElement("style");
  style.id = "transporter-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    @keyframes bloomIn {
      0%   { opacity: 0; transform: translateY(18px) scale(0.97); }
      100% { opacity: 1; transform: translateY(0)    scale(1);    }
    }
    @keyframes fadeSlide {
      0%   { opacity: 0; transform: translateX(-12px); }
      100% { opacity: 1; transform: translateX(0);     }
    }
    @keyframes rowReveal {
      0%   { opacity: 0; transform: translateY(8px); }
      100% { opacity: 1; transform: translateY(0);   }
    }
    @keyframes pulseRose {
      0%, 100% { box-shadow: 0 0 0 0 rgba(212,133,154,0.18); }
      50%       { box-shadow: 0 0 0 6px rgba(212,133,154,0.06); }
    }
    @keyframes shimmerLine {
      0%   { background-position: -400px 0; }
      100% { background-position:  400px 0; }
    }

   .tr-page * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
    .tr-page   { animation: bloomIn 0.6s ease both; }

  
    /* Topbar */
  .tr-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 16px 32px;

  background: rgba(255,255,255,.92);
  backdrop-filter: blur(18px);

  border-bottom: 1px solid #e2e8f0;

  position: sticky;
  top: 0;
  z-index: 50;

  animation: fadeSlide 0.5s ease both;
}
    .tr-brand {
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tr-brand::before {
  content: "🚚";
  font-size: 20px;
  color: #475569;
}

/* Content */
.tr-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 36px 24px;
  position: relative;
  z-index: 1;
}

/* Tab bar */
.tr-tab-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 28px;

  background: white;
  padding: 6px 8px;

  border-radius: 16px;
  border: 1px solid #e2e8f0;

  width: fit-content;

  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.08);
  animation: bloomIn 0.5s 0.1s ease both;
}

.tr-tab-btn {
  padding: 9px 22px;
  border-radius: 12px;
  border: none;

  cursor: pointer;

  font-size: 13px;
  font-weight: 700;

  letter-spacing: 0.5px;
  transition: all 0.22s ease;

  font-family: 'Inter', sans-serif;
}

.tr-tab-btn.active {
  background: linear-gradient(
    135deg,
    #334155 0%,
    #475569 100%
  );

  color: white;
}

.tr-tab-btn:not(.active) {
  background: transparent;
  color: #64748b;
}

.tr-tab-btn:not(.active):hover {
  background: #f8fafc;
  color: #334155;
}

/* Table */
.tr-table-wrap {
  background: white;

  border-radius: 18px;
  border: 1px solid #e2e8f0;

  overflow: hidden;

  box-shadow: 0 4px 24px rgba(15, 23, 42, 0.08);

  animation: bloomIn 0.45s ease both;
}

.tr-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  table-layout: fixed;
}

.tr-table thead {
  background: #f8fafc;
}

.tr-table th {
  padding: 14px 18px;
  text-align: center;

  font-size: 11px;
  font-weight: 700;

  letter-spacing: 1px;
  text-transform: uppercase;

  color: #334155;

  border-bottom: 1px solid #e2e8f0;
}

.tr-table td {
  padding: 13px 18px;
  text-align: center;

  border-bottom: 1px solid #e2e8f0;

  color: #0f172a;
  vertical-align: middle;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tr-table tbody tr {
  animation: rowReveal 0.35s ease both;
  transition: background 0.18s;
}

.tr-table tbody tr:hover {
  background: #f8fafc;
}

.tr-table tbody tr:last-child td {
  border-bottom: none;
}

/* Buttons */
.tr-btn-logout {
  padding: 8px 20px;

  background: #f8fafc;
  color: #334155;

  border: 1px solid #cbd5e1;
  border-radius: 24px;

  cursor: pointer;

  font-size: 13px;
  font-weight: 700;

  transition: all 0.2s;
  font-family: 'Inter', sans-serif;
}

.tr-btn-logout:hover {
  background: #334155;
  color: white;
  border-color: #334155;
}

.tr-btn-green {
  padding: 5px 14px;

  background: #dcfce7;
  color: #166534;

  border: 1px solid #16a34a;
  border-radius: 18px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 700;

  margin-right: 6px;

  transition: all 0.18s;
}

.tr-btn-green:hover {
  opacity: 0.9;
}

.tr-btn-blue {
  padding: 5px 14px;

  background: #dbeafe;
  color: #1d4ed8;

  border: 1px solid #2563eb;
  border-radius: 18px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 700;

  transition: all 0.18s;
}

.tr-btn-blue:hover {
  opacity: 0.9;
}

.tr-btn-rose {
  padding: 5px 14px;

  background: #334155;
  color: white;

  border: none;
  border-radius: 18px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 700;

  margin-right: 6px;

  transition: all 0.18s;
}

.tr-btn-rose:hover {
  opacity: 0.9;
}

/* Badge */
.tr-badge {
  display: inline-block;
  padding: 4px 13px;

  border-radius: 20px;

  font-size: 11px;
  font-weight: 700;

  letter-spacing: 0.5px;
}

.tr-badge-selesai {
  background: #dcfce7;
  color: #166534;
}

.tr-badge-proses {
  background: #ffedd5;
  color: #9a3412;
}

.tr-badge-menunggu {
  background: #e2e8f0;
  color: #475569;
}

.tr-empty td {
  text-align: center !important;
  color: #94a3b8;
  padding: 32px !important;
  font-style: italic;
}

.tr-section {
  animation: bloomIn 0.4s ease both;
}


  `;
  document.head.appendChild(style);
};


function Badge({ status }) {
  const s = (status || "").toLowerCase();
  const cls = s === "selesai" ? "tr-badge-selesai"
    : s === "proses" ? "tr-badge-proses"
    : "tr-badge-menunggu";
  return <span className={`tr-badge ${cls}`}>{status}</span>;
}

export default function Transporter() {
  injectStyles();

  const [tab, setTab] = useState("peta");
  const [data, setData] = useState({ warga: [], tugas: [] });
  const [myId, setMyId] = useState(null);

  const parseLocation = (loc) => {
    if (!loc) return null;
    try {
      if (typeof loc === "string") return JSON.parse(loc);
      return loc;
    } catch { return null; }
  };

  const fetchAll = async (tid) => {
    const transporterId = tid || myId;
    const { data: wargaData } = await supabase.from("warga").select("*");
    const { data: tugasData } = await supabase
      .from("pengangkutan")
      .select("*, warga (*)")
      .eq("transporter_id", transporterId);
    setData({ warga: wargaData || [], tugas: tugasData || [] });
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      setMyId(user.id);
      fetchAll(user.id);
    });
  }, []);

  const handleAction = async (id, status) => {
    const { error } = await supabase.from("pengangkutan").update({ status }).eq("id", id);
    if (error) { alert(error.message); return; }
    fetchAll();
  };

  const ambilTugas = async (wargaId) => {
    const { error } = await supabase.from("pengangkutan").insert([{
      warga_id: wargaId, transporter_id: myId, status: "proses"
    }]);
    if (error) { alert(error.message); return; }
    fetchAll();
  };

  const openRoute = (loc) => {
    const p = parseLocation(loc);
    if (!p?.lat || !p?.lng) { alert("Lokasi tidak tersedia"); return; }
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`, "_blank");
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const TABS = ["peta", "warga", "tugas"];

  return (
    <div
      className="tr-page"
   style={{
  minHeight: "100vh",
  background: `linear-gradient(
    135deg,
    #f8fafc 0%,
    #f1f5f9 50%,
    #e2e8f0 100%
  )`
}}
    >
    

      {/* Topbar */}
      <header className="tr-topbar">
        <div className="tr-brand">Dashboard Transporter</div>
        <button className="tr-btn-logout" onClick={logout}>Logout</button>
      </header>

      <main className="tr-content">

        {/* Tab Bar */}
        <div className="tr-tab-bar">
          {TABS.map(t => (
            <button
              key={t}
              className={`tr-tab-btn${tab === t ? " active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* PETA */}
        {tab === "peta" && (
          <div className="tr-section">
            <Map data={data.warga} />
          </div>
        )}

        {/* WARGA */}
        {tab === "warga" && (
          <div className="tr-table-wrap tr-section">
            <table className="tr-table">
              <colgroup>
                <col style={{ width: "33.3%" }} />
                <col style={{ width: "33.3%" }} />
                <col style={{ width: "33.3%" }} />
              </colgroup>
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Alamat</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.warga.length === 0 && (
                  <tr className="tr-empty"><td colSpan={3}>Belum ada data warga.</td></tr>
                )}
                {data.warga.map(w => (
                  <tr key={w.id}>
                    <td>{w.nama}</td>
                    <td>{w.alamat}</td>
                    <td>
                      <button className="tr-btn-rose" onClick={() => ambilTugas(w.id)}>Ambil</button>
                      <button className="tr-btn-blue" onClick={() => openRoute(w.location)}>Rute</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TUGAS */}
        {tab === "tugas" && (
          <div className="tr-table-wrap tr-section">
            <table className="tr-table">
              <colgroup>
                <col style={{ width: "33.3%" }} />
                <col style={{ width: "33.3%" }} />
                <col style={{ width: "33.3%" }} />
              </colgroup>
              <thead>
                <tr>
                  <th>Warga</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.tugas.length === 0 && (
                  <tr className="tr-empty"><td colSpan={3}>Belum ada tugas.</td></tr>
                )}
                {data.tugas.map(t => (
                  <tr key={t.id}>
                    <td>{t.warga?.nama}</td>
                    <td><Badge status={t.status} /></td>
                    <td>
                      {t.status === "proses" && (
                        <button className="tr-btn-green" onClick={() => handleAction(t.id, "selesai")}>Selesai</button>
                      )}
                      <button className="tr-btn-blue" onClick={() => openRoute(t.warga?.location)}>Rute</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>
    </div>
  );
}