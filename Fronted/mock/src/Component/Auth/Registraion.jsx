import React, { useState } from "react";
import api from "../Api/axios";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
.ep-auth-root {
  min-height: 100vh; display: flex;
  background: #080e1a; font-family: 'DM Sans', sans-serif;
  position: relative; overflow: hidden;
}
.ep-auth-orb1 {
  position: fixed; width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(0,229,192,0.09), transparent 70%);
  filter: blur(80px); top: -100px; left: -100px; pointer-events: none; z-index: 0;
}
.ep-auth-orb2 {
  position: fixed; width: 400px; height: 400px; border-radius: 50%;
  background: radial-gradient(circle, rgba(245,166,35,0.06), transparent 70%);
  filter: blur(80px); bottom: -80px; right: -80px; pointer-events: none; z-index: 0;
}
.ep-auth-left {
  flex: 1; display: none; align-items: center; justify-content: center;
  padding: 60px; position: relative; z-index: 1;
  background: linear-gradient(135deg, rgba(0,229,192,0.04), rgba(8,14,26,0));
  border-right: 1px solid rgba(255,255,255,0.05);
}
@media (min-width: 1024px) { .ep-auth-left { display: flex; } }
.ep-auth-brand {
  font-family: 'Playfair Display', serif;
  font-size: 32px; font-weight: 900; color: #e8edf5;
  margin-bottom: 12px; letter-spacing: -0.02em;
}
.ep-auth-brand span { color: #00e5c0; }
.ep-auth-tagline { color: #7a8ba8; font-size: 16px; line-height: 1.7; max-width: 340px; margin-bottom: 40px; }
.ep-feat-list { display: flex; flex-direction: column; gap: 16px; }
.ep-feat-row {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 18px; background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07); border-radius: 12px;
  transition: all 0.2s;
}
.ep-feat-row:hover { background: rgba(0,229,192,0.05); border-color: rgba(0,229,192,0.2); }
.ep-feat-icon { font-size: 20px; }
.ep-feat-text { font-size: 13px; color: #e8edf5; font-weight: 500; }
.ep-feat-sub { font-size: 11px; color: #7a8ba8; }

.ep-auth-right {
  flex: 1; display: flex; align-items: center; justify-content: center;
  padding: 40px 32px; position: relative; z-index: 1;
}
.ep-auth-card {
  width: 100%; max-width: 460px;
}
.ep-auth-header { margin-bottom: 32px; }
.ep-auth-title {
  font-family: 'Playfair Display', serif;
  font-size: 30px; font-weight: 900; color: #e8edf5;
  letter-spacing: -0.02em; margin-bottom: 8px;
}
.ep-auth-title em { color: #00e5c0; font-style: italic; }
.ep-auth-subtitle { color: #7a8ba8; font-size: 14px; }

.ep-form { display: flex; flex-direction: column; gap: 16px; }
.ep-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.ep-field { display: flex; flex-direction: column; gap: 6px; }
.ep-label { font-size: 12px; font-weight: 600; color: #7a8ba8; letter-spacing: 0.06em; text-transform: uppercase; }
.ep-input {
  padding: 11px 14px; border-radius: 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  color: #e8edf5; font-family: 'DM Sans', sans-serif; font-size: 14px;
  outline: none; transition: all 0.2s; width: 100%;
}
.ep-input:focus { border-color: rgba(0,229,192,0.45); background: rgba(0,229,192,0.03); box-shadow: 0 0 0 3px rgba(0,229,192,0.08); }
.ep-input::placeholder { color: #4a5568; }
.ep-input:disabled { opacity: 0.4; cursor: not-allowed; }

.ep-submit {
  padding: 13px; border-radius: 11px;
  background: #00e5c0; color: #000;
  font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700;
  cursor: pointer; border: none; transition: all 0.25s; margin-top: 4px;
  letter-spacing: 0.01em;
}
.ep-submit:hover { background: #00ccaa; transform: translateY(-1px); box-shadow: 0 12px 30px rgba(0,229,192,0.2); }
.ep-submit:active { transform: translateY(0); }

.ep-auth-footer { text-align: center; margin-top: 20px; font-size: 14px; color: #7a8ba8; }
.ep-auth-link { color: #00e5c0; font-weight: 600; text-decoration: none; }
.ep-auth-link:hover { text-decoration: underline; }

.ep-divider {
  display: flex; align-items: center; gap: 12px;
  margin: 4px 0;
}
.ep-divider-line { flex: 1; height: 1px; background: rgba(255,255,255,0.07); }
.ep-divider-text { font-size: 12px; color: #4a5568; }
`;

const Registration = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "", standardName: "", division: "",
    rollNumber: "", email: "", password: "", phone: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", formData);
      alert(t("auth.registerSuccess"));
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || t("auth.registerFail"));
    }
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="ep-auth-root">
        <div className="ep-auth-orb1" />
        <div className="ep-auth-orb2" />

        {/* LEFT PANEL */}
        <div className="ep-auth-left">
          <div>
            <div className="ep-auth-brand">Exam<span>Prep</span></div>
            <p className="ep-auth-tagline">
              Join 50,000+ students preparing smarter with AI-powered mock tests and personalized study plans.
            </p>
            <div className="ep-feat-list">
              {[
                { icon: "🤖", text: "AI-Powered Mock Tests", sub: "Adaptive questions that match your level" },
                { icon: "📊", text: "Performance Analytics", sub: "Track progress with detailed charts" },
                { icon: "👥", text: "Group Exams", sub: "Compete with friends in real-time" },
                { icon: "🔐", text: "AI Proctoring", sub: "Fair & secure exam environment" },
              ].map(f => (
                <div key={f.text} className="ep-feat-row">
                  <span className="ep-feat-icon">{f.icon}</span>
                  <div>
                    <div className="ep-feat-text">{f.text}</div>
                    <div className="ep-feat-sub">{f.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="ep-auth-right">
          <div className="ep-auth-card">
            <div className="ep-auth-header">
              <h1 className="ep-auth-title">Create your <em>account</em></h1>
              <p className="ep-auth-subtitle">Start your exam preparation journey today — it's free.</p>
            </div>

            <form className="ep-form" onSubmit={handleSubmit}>
              <div className="ep-form-grid">
                <div className="ep-field">
                  <label className="ep-label">{t("auth.name")}</label>
                  <input className="ep-input" type="text" name="name"
                    value={formData.name} onChange={handleChange}
                    placeholder="Full name" required />
                </div>
                <div className="ep-field">
                  <label className="ep-label">{t("auth.email")}</label>
                  <input className="ep-input" type="email" name="email"
                    value={formData.email} onChange={handleChange}
                    placeholder="you@example.com" required />
                </div>
              </div>

              <div className="ep-form-grid">
                <div className="ep-field">
                  <label className="ep-label">{t("auth.Std/Year") || "STD / Year"}</label>
                  <input className="ep-input" type="text" name="standardName"
                    value={formData.standardName} onChange={handleChange}
                    placeholder="e.g. FY, SY, TY, 10th" required />
                </div>
                <div className="ep-field">
                  <label className="ep-label">{t("auth.rno") || "Roll Number"}</label>
                  <input className="ep-input" type="text" name="rollNumber"
                    value={formData.rollNumber} onChange={handleChange}
                    placeholder="Roll Number" required />
                </div>
              </div>

              <div className="ep-form-grid">
                <div className="ep-field">
                  <label className="ep-label">{t("auth.department") || "Division"}</label>
                  <input className="ep-input" type="text" name="division"
                    value={formData.division} onChange={handleChange}
                    placeholder="Division / Department" required />
                </div>
                <div className="ep-field">
                  <label className="ep-label">{t("auth.phone")}</label>
                  <input className="ep-input" type="text" name="phone"
                    value={formData.phone} onChange={handleChange}
                    placeholder="Phone number" required />
                </div>
              </div>

              <div className="ep-field">
                <label className="ep-label">{t("auth.password")}</label>
                <input className="ep-input" type="password" name="password"
                  value={formData.password} onChange={handleChange}
                  placeholder="Create a strong password" required />
              </div>

              <button type="submit" className="ep-submit">
                Create Account →
              </button>
            </form>

            <p className="ep-auth-footer">
              {t("auth.haveAccount")}{" "}
              <Link to="/login" className="ep-auth-link">{t("common.login") || "Login"}</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;
