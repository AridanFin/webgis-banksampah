import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Link } from "react-router-dom";

const injectLoginStyles = () => {
  if (document.getElementById("login-floral-styles")) return;
  const style = document.createElement("style");
  style.id = "login-floral-styles";
  style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes floatBlob {
  0%,100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

.login-bg {
  min-height: 100vh;
  background: linear-gradient(
    135deg,
    #f8fafc 0%,
    #eef6f5 40%,
    #e2f3f1 70%,
    #f8fafc 100%
  );
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Inter', sans-serif;
  position: relative;
  overflow: hidden;
}

.login-blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  animation: floatBlob 8s ease-in-out infinite;
  filter: blur(10px);
}

.login-card {
  width: 100%;
  max-width: 420px;

  background: rgba(255,255,255,.95);
  backdrop-filter: blur(18px);

  border: 1px solid #e2e8f0;
  border-radius: 24px;

  padding: 40px;

  box-shadow:
    0 10px 25px rgba(15,23,42,.08),
    0 4px 10px rgba(15,23,42,.04);

  animation: fadeUp .5s ease;
  z-index: 10;
}

.login-card::before {
  content: "";
  display: block;

  height: 4px;

  position: absolute;
  left: 0;
  right: 0;
  top: 0;

  border-radius: 24px 24px 0 0;

  background: linear-gradient(
    90deg,
    #0f766e,
    #14b8a6,
    #0f766e
  );
}

.login-flower {
  font-size: 40px;
  text-align: center;
  margin-bottom: 10px;
}

.login-title {
  text-align: center;
  color: #0f172a;
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 6px;
}

.login-subtitle {
  text-align: center;
  color: #64748b;
  font-size: 14px;
  margin-bottom: 24px;
}

.login-divider {
  width: 60px;
  height: 3px;
  margin: 0 auto 20px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    transparent,
    #14b8a6,
    transparent
  );
}

.login-label {
  display: block;
  margin-bottom: 8px;

  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

.login-input {
  width: 100%;
  box-sizing: border-box;

  padding: 12px 14px;
  margin-bottom: 18px;

  border: 1px solid #cbd5e1;
  border-radius: 12px;

  background: white;

  color: #0f172a;
  font-size: 14px;

  transition: .2s;
}

.login-input:focus {
  outline: none;
  border-color: #0f766e;
  box-shadow: 0 0 0 4px rgba(15,118,110,.12);
}

.login-input::placeholder {
  color: #94a3b8;
}

.login-btn {
  width: 100%;

  border: none;
  border-radius: 12px;

  padding: 13px;

  cursor: pointer;

  background: linear-gradient(
    135deg,
    #0f766e,
    #14b8a6
  );

  color: white;
  font-size: 15px;
  font-weight: 600;

  transition: .2s;

  box-shadow:
    0 8px 20px rgba(15,118,110,.25);
}

.login-btn:hover {
  transform: translateY(-2px);
}

.login-footer {
  margin-top: 22px;
  text-align: center;

  color: #64748b;
  font-size: 14px;
}

.login-footer a {
  color: #0f766e;
  font-weight: 600;
  text-decoration: none;
}

.login-footer a:hover {
  text-decoration: underline;
}

    .login-divider {
      width: 40px;
      height: 2px;
      background: linear-gradient(90deg, transparent, #e8a0b0, transparent);
      margin: 0 auto 24px;
      border-radius: 2px;
    }
  `;
  document.head.appendChild(style);
};

const LOGIN_BLOBS = [
  { w: 120, h: 90,  left: "-5%",  top: "10%", delay: 0,   dur: 8,  color: "#f2c4ce" },
  { w: 80,  h: 60,  left: "80%",  top: "5%",  delay: 1.5, dur: 10, color: "#f5ddd4" },
  { w: 150, h: 110, left: "70%",  top: "65%", delay: 0.8, dur: 12, color: "#fce8ee" },
  { w: 70,  h: 55,  left: "5%",   top: "72%", delay: 2,   dur: 9,  color: "#f2c4ce" },
  { w: 55,  h: 40,  left: "45%",  top: "-4%", delay: 0.4, dur: 7,  color: "#e8d8c0" },
];

export default function Login() {
  injectLoginStyles();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) alert(error.message);
    else window.location.href = "/";
  };

  return (
    <div className="login-bg">
      {/* Petal blobs */}
      {LOGIN_BLOBS.map((b, i) => (
        <div
          key={i}
          className="login-blob"
          style={{
            width: b.w,
            height: b.h,
            left: b.left,
            top: b.top,
            background: b.color,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            opacity: 0.22,
          }}
        />
      ))}

      <div className="login-card">
        <div className="login-flower">♻️</div>
        <h2 className="login-title">Selamat Datang</h2>
        <div className="login-divider" />
        <p className="login-subtitle">Masuk ke akun Anda</p>

        <label className="login-label">Email</label>
        <input
          className="login-input"
          placeholder="nama@email.com"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="login-label">Password</label>
        <input
          className="login-input"
          type="password"
          placeholder="••••••••"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={login}>
          Masuk
        </button>

        <p className="login-footer">
          Belum punya akun?{" "}
          <Link to="/register">Daftar di sini</Link>
        </p>
      </div>
    </div>
  );
}