import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import Map from "../components/Map";

// ── Floral Soft Pink & Beige Design Tokens ──────────────────
const C = {
  primary: "#334155",
  primaryLight: "#f8fafc",
  primaryMid: "#64748b",

  success: "#16a34a",
  successBg: "#dcfce7",

  warning: "#ea580c",
  warningBg: "#ffedd5",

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
  if (document.getElementById("warga-floral-styles")) return;
  const style = document.createElement("style");
  style.id = "warga-floral-styles";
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
      0%   { opacity: 0; transform: translateY(6px); }
      100% { opacity: 1; transform: translateY(0);   }
    }
    @keyframes shimmerLine {
      0%   { background-position: -400px 0; }
      100% { background-position:  400px 0; }
    }

    .wg-page * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
    .wg-page   { animation: bloomIn 0.6s ease both; }

    
    

    /* Topbar */
    .wg-topbar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 16px 32px;
      background: rgba(255,255,255,.92);; backdrop-filter: blur(18px);
      border-bottom: 1px solid #e2e8f0;
      position: sticky; top: 0; z-index: 50;
      animation: fadeSlide 0.5s ease both;
    }
    .wg-brand {
      font-family: 'Inter', sans-serif;
      font-size: 22px; font-weight: 700; color: #0f172a;;
      letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;
    }
    .wg-brand::before { content: "🏠"; font-size: 20px; color: #475569; }

    /* Content */
    .wg-content { max-width: 1100px; margin: 0 auto; padding: 36px 24px; position: relative; z-index: 1; }
    .wg-grid    { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    @media (max-width: 768px) { .wg-grid { grid-template-columns: 1fr; } }

    /* Card */
    .wg-card {
      background: white;
      border-radius: 18px; border: 1px solid #e2e8f0;
      overflow: hidden;
      box-shadow: 0 4px 24px rgba(15,23,42,0.08);
      animation: bloomIn 0.45s ease both;
    }
    .wg-card-header {
      padding: 16px 22px;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      font-family: 'Inter', sans-serif;
      font-size: 16px; font-weight: 700; color: #334155;
      letter-spacing: 0.3px;
      display: flex; align-items: center; gap: 8px;
    }
    .wg-card-body { padding: 22px; }

    /* Section title */
    .wg-section-title {
     font-family: 'Inter', sans-serif;
      font-size: 15px; font-weight: 700; color: #334155;
      margin: 0 0 14px; letter-spacing: 0.3px;
      display: flex; align-items: center; gap: 6px;
    }
    .wg-section-title::before { content: "•"; font-size: 13px; color: #475569; }

    /* Inputs */
    .wg-input {
      width: 100%; padding: 11px 16px;
      border: 1px solid #e2e8f0; border-radius: 12px;
      background: white; color: #0f172a;
      font-size: 14px; font-family: 'Inter', sans-serif; outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      margin-bottom: 12px;
    }
    .wg-input:focus {
      border-color: #475569;
      box-shadow: 0 0 0 4px rgba(51,65,85,.12);
      background: white;
    }
    .wg-input::placeholder { color: #c0a0a8; }

    /* Buttons */
    .wg-btn-logout {
  padding: 8px 20px;
  background: #f8fafc;
  color: #334155;

  border: 1px solid #cbd5e1;
  border-radius: 24px;

  cursor: pointer;
  font-size: 13px;
  font-weight: 700;

  transition: all .2s;
}
    .wg-btn-logout:hover { background: #334155; color: white; border-color: #334155; transform: translateY(-1px); }

    .wg-btn {
      width: 100%; padding: 12px;
      border: none; border-radius: 12px;
      cursor: pointer; font-size: 14px; font-weight: 700;
      font-family: 'Inter', sans-serif; letter-spacing: 0.3px;
      margin-bottom: 10px; transition: all 0.18s;
    }
    .wg-btn-rose {
  background: #334155;
  color: white;
  border: none;
}
    .wg-btn-rose:hover { transform: translateY(-2px); box-shadow: 0 5px 18px rgba(192,96,122,0.35); }

    .wg-btn-green {
  background: #dcfce7;
  color: #166534;
  box-shadow: none;
}

.wg-btn-amber {
  background: #ffedd5;
  color: #9a3412;
  box-shadow: none;
}

.wg-btn-purple {
  background: #dbeafe;
  color: #1d4ed8;
  box-shadow: none;
}
    .wg-btn-green:hover { transform: translateY(-2px); box-shadow: 0 5px 18px rgba(106,170,138,0.32); }

    .wg-btn-amber {
      background: linear-gradient(135deg, #b8863c, #c8963c);
      color: white; box-shadow: 0 3px 12px rgba(200,150,60,0.22);
    }
    .wg-btn-amber:hover { transform: translateY(-2px); box-shadow: 0 5px 18px rgba(200,150,60,0.32); }

    .wg-btn-purple {
      background: linear-gradient(135deg, #8a62b0, #9a72c0);
      color: white; box-shadow: 0 3px 12px rgba(154,114,192,0.22);
    }
    .wg-btn-purple:hover { transform: translateY(-2px); box-shadow: 0 5px 18px rgba(154,114,192,0.32); }

    /* History items */
    .wg-history-item {
      padding: 11px 14px;
      border-bottom: 1px solid rgba(224,205,184,0.5);
      font-size: 13px; color: #0f172a;
      display: flex; justify-content: space-between; align-items: center;
      animation: rowReveal 0.3s ease both;
      transition: background 0.15s;
    }
    .wg-history-item:hover { background: rgba(252,232,238,0.3); }
    .wg-history-item:last-child { border-bottom: none; }
    .wg-history-date { font-size: 11px; color: #c0a0a8; font-weight: 700; }

    /* History status badge */
    .wg-badge {
      display: inline-block; padding: 3px 11px;
      border-radius: 20px; font-size: 11px; font-weight: 700;
    }
    .wg-badge-sudah    { background: #eaf5ef; color: #7ab89a; }
    .wg-badge-menunggu { background: #f8fafc; color: #334155; }
    .wg-badge-proses   { background: #f0eafa; color: #9a72c0; }
    .wg-badge-selesai  { background: #eaf5ef; color: #7ab89a; }

    .wg-empty { color: #c0a0a8; font-style: italic; font-size: 13px; padding: 12px 0; text-align: center; }

    .wg-divider {
      height: 1px; background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
      margin: 16px 0;
    }
  `;
  document.head.appendChild(style);
};





function StatusBadge({ status }) {
  const s = (status || "").toLowerCase();
  const cls = s === "sudah" ? "wg-badge-sudah"
    : s === "selesai" ? "wg-badge-selesai"
    : s === "proses"  ? "wg-badge-proses"
    : "wg-badge-menunggu";
  return <span className={`wg-badge ${cls}`}>{status}</span>;
}

export default function Warga() {
  injectStyles();

  const [warga, setWarga]   = useState(null);
  const [latLng, setLatLng] = useState(null);
  const [form, setForm]     = useState({ nama: "", alamat: "", jenis: "", berat: "" });
  const [history, setHistory] = useState({ sampah: [], bayar: [], angkut: [] });

  const refresh = async (id) => {
    const s = await supabase.from("sampah").select("*").eq("warga_id", id);
    const b = await supabase.from("pembayaran").select("*").eq("warga_id", id);
    const a = await supabase.from("pengangkutan").select("*").eq("warga_id", id);
    setHistory({ sampah: s.data || [], bayar: b.data || [], angkut: a.data || [] });
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        supabase.from("warga").select("*").eq("user_id", user.id).maybeSingle().then(({ data }) => {
          if (data) {
            setWarga(data);
            setForm(f => ({ ...f, nama: data.nama, alamat: data.alamat }));
            refresh(data.id);
          }
        });
      }
    });
  }, []);

  const saveProfile = async () => {
    if (!latLng) return alert("Pilih lokasi di peta!");
    const user = (await supabase.auth.getUser()).data.user;
    const payload = { user_id: user.id, nama: form.nama, alamat: form.alamat, location: `POINT(${latLng.lng} ${latLng.lat})` };
    const { data } = warga
      ? await supabase.from("warga").update(payload).eq("id", warga.id).select().single()
      : await supabase.from("warga").insert(payload).select().single();
    if (data) { setWarga(data); alert("Profil disimpan!"); refresh(data.id); }
  };

  const addData = async (table, payload) => {
    if (!warga) return alert("Simpan profil dulu!");
    await supabase.from(table).insert({ warga_id: warga.id, ...payload });
    alert("Berhasil!"); refresh(warga.id);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  return (
    <div
      className="wg-page"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
      }}
    >

      {/* Topbar */}
      <header className="wg-topbar">
        <div className="wg-brand">Portal Warga</div>
        <button className="wg-btn-logout" onClick={logout}>Logout</button>
      </header>

      <main className="wg-content">
        <div className="wg-grid">

          {/* ── Kolom Kiri: Profil + Aksi ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Profil & Lokasi */}
            <div className="wg-card">
              <div className="wg-card-header">🏠 Profil &amp; Lokasi</div>
              <div className="wg-card-body">
                <input
                  className="wg-input"
                  placeholder="Nama lengkap"
                  value={form.nama}
                  onChange={e => setForm({ ...form, nama: e.target.value })}
                />
                <input
                  className="wg-input"
                  placeholder="Alamat"
                  value={form.alamat}
                  onChange={e => setForm({ ...form, alamat: e.target.value })}
                />
                <Map setLatLng={setLatLng} selectedMarker={latLng} />
                <button
                  className="wg-btn wg-btn-rose"
                  style={{ marginTop: 14 }}
                  onClick={saveProfile}
                >
                  Simpan Profil &amp; Lokasi
                </button>
              </div>
            </div>

            {/* Aksi */}
            <div className="wg-card">
              <div className="wg-card-header">✦ Aksi</div>
              <div className="wg-card-body">
                <p className="wg-section-title">Data Sampah</p>
                <input
                  className="wg-input"
                  placeholder="Jenis sampah"
                  onChange={e => setForm({ ...form, jenis: e.target.value })}
                />
                <input
                  className="wg-input"
                  placeholder="Berat (kg)"
                  type="number"
                  onChange={e => setForm({ ...form, berat: e.target.value })}
                />
                <button
                  className="wg-btn wg-btn-green"
                  onClick={() => addData("sampah", { jenis: form.jenis, berat: form.berat })}
                >
                  Kirim Data Sampah
                </button>

                <div className="wg-divider" />

                <button
                  className="wg-btn wg-btn-amber"
                  onClick={() => addData("pengangkutan", { status: "Menunggu" })}
                >
                  Request Pengangkutan
                </button>
                <button
                  className="wg-btn wg-btn-purple"
                  style={{ marginBottom: 0 }}
                  onClick={() => addData("pembayaran", { status: "sudah", tanggal: new Date() })}
                >
                  Bayar Iuran
                </button>
              </div>
            </div>

          </div>

          {/* ── Kolom Kanan: Riwayat ── */}
          <div className="wg-card" style={{ height: "fit-content" }}>
            <div className="wg-card-header">📋 Riwayat</div>
            <div className="wg-card-body">

              <p className="wg-section-title">Pengangkutan</p>
              {history.angkut.length === 0
                ? <div className="wg-empty">Belum ada riwayat pengangkutan.</div>
                : history.angkut.map(a => (
                  <div key={a.id} className="wg-history-item">
                    <span>{a.transporter_id ? "Ada Petugas" : "Menunggu Petugas"}</span>
                    <StatusBadge status={a.status} />
                  </div>
                ))
              }

              <div className="wg-divider" />

              <p className="wg-section-title">Pembayaran</p>
              {history.bayar.length === 0
                ? <div className="wg-empty">Belum ada riwayat pembayaran.</div>
                : history.bayar.map(b => (
                  <div key={b.id} className="wg-history-item">
                    <span className="wg-history-date">
                      {new Date(b.tanggal).toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" })}
                    </span>
                    <StatusBadge status={b.status} />
                  </div>
                ))
              }

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}