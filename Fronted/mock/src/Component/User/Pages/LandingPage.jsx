import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const slides = [
  { titleKey: "landing.slide1.title", highlightKey: "landing.slide1.highlight", descKey: "landing.slide1.desc", featureKeys: "landing.slide1.features", emoji: "🤖" },
  { titleKey: "landing.slide2.title", highlightKey: "landing.slide2.highlight", descKey: "landing.slide2.desc", featureKeys: "landing.slide2.features", emoji: "👥" },
  { titleKey: "landing.slide3.title", highlightKey: "landing.slide3.highlight", descKey: "landing.slide3.desc", featureKeys: "landing.slide3.features", emoji: "🔐" },
];

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');

.lp-root {
  min-height: 100vh;
  background: #080e1a;
  color: #e8edf5;
  font-family: 'DM Sans', sans-serif;
  overflow-x: hidden;
  position: relative;
}
.lp-root::before {
  content: '';
  position: fixed; inset: 0; z-index: 0;
  opacity: 0.02; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px;
}

/* ORBS */
.lp-orb {
  position: fixed; border-radius: 50%; filter: blur(100px);
  pointer-events: none; z-index: 0;
  animation: orbFloat 8s ease-in-out infinite;
}
.lp-orb1 { width:500px; height:500px; background:radial-gradient(circle,rgba(0,229,192,0.1),transparent 70%); top:-100px; left:-100px; }
.lp-orb2 { width:400px; height:400px; background:radial-gradient(circle,rgba(245,166,35,0.07),transparent 70%); bottom:-80px; right:-80px; animation-delay:-3s; }
@keyframes orbFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }

/* NAV */
.lp-nav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 6%; height: 68px;
  background: rgba(8,14,26,0.92);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.lp-logo {
  font-family: 'Playfair Display', serif;
  font-size: 22px; font-weight: 900;
  color: #e8edf5; cursor: pointer; letter-spacing: -0.02em;
}
.lp-logo span { color: #00e5c0; }
.lp-nav-right { display: flex; align-items: center; gap: 12px; }
.lp-lang {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  color: #e8edf5; border-radius: 8px;
  padding: 7px 12px; font-size: 13px;
  font-family: 'DM Sans', sans-serif; cursor: pointer; outline: none;
}
.lp-theme-btn {
  width: 38px; height: 38px; border-radius: 9px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  color: #e8edf5; cursor: pointer; font-size: 16px;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.2s;
}
.lp-theme-btn:hover { background: rgba(0,229,192,0.1); border-color: rgba(0,229,192,0.3); }
.lp-btn-ghost {
  padding: 9px 22px; border-radius: 9px;
  border: 1px solid rgba(255,255,255,0.12);
  color: #e8edf5; background: transparent;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
  cursor: pointer; transition: all 0.2s; text-decoration: none;
}
.lp-btn-ghost:hover { background: rgba(255,255,255,0.05); }
.lp-btn-teal {
  padding: 9px 22px; border-radius: 9px;
  background: #00e5c0; color: #000;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; border: none; transition: all 0.2s;
}
.lp-btn-teal:hover { background: #00ccaa; transform: translateY(-1px); }

/* HERO */
.lp-hero {
  position: relative; z-index: 1;
  min-height: calc(100vh - 68px);
  display: flex; align-items: center; justify-content: center;
  padding: 80px 6%; text-align: center;
}
.lp-hero-inner { max-width: 900px; width: 100%; }
.lp-tag {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(0,229,192,0.08);
  border: 1px solid rgba(0,229,192,0.25);
  color: #00e5c0; border-radius: 100px;
  padding: 6px 18px; font-size: 12px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  margin-bottom: 28px;
  animation: fadeUp 0.6s ease both;
}
.lp-tag-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #00e5c0;
  animation: pulse 2s ease infinite;
}
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.6)} }
.lp-h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(36px, 6vw, 80px);
  font-weight: 900; line-height: 1.06;
  letter-spacing: -0.03em;
  animation: fadeUp 0.7s ease 0.1s both;
  color: #e8edf5;
}
.lp-h1 em { color: #00e5c0; font-style: italic; }
.lp-sub {
  max-width: 560px; margin: 22px auto 0;
  color: #7a8ba8; font-size: clamp(15px, 2vw, 18px);
  font-weight: 300; line-height: 1.7;
  animation: fadeUp 0.7s ease 0.2s both;
}
.lp-actions {
  display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;
  margin-top: 44px;
  animation: fadeUp 0.7s ease 0.3s both;
}
.lp-cta {
  padding: 15px 36px; border-radius: 12px;
  background: #00e5c0; color: #000;
  font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700;
  cursor: pointer; border: none; transition: all 0.25s;
}
.lp-cta:hover { background: #00ccaa; transform: translateY(-2px); box-shadow: 0 16px 40px rgba(0,229,192,0.25); }
.lp-cta-ghost {
  padding: 15px 36px; border-radius: 12px;
  background: transparent; color: #e8edf5;
  font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 500;
  cursor: pointer; border: 1px solid rgba(255,255,255,0.12); transition: all 0.25s;
}
.lp-cta-ghost:hover { background: rgba(255,255,255,0.04); transform: translateY(-2px); }

/* SLIDE AREA */
.lp-slide {
  margin-top: 60px; padding-top: 48px;
  border-top: 1px solid rgba(255,255,255,0.06);
  animation: fadeUp 0.7s ease 0.4s both;
}
.lp-slide-emoji {
  font-size: 48px; margin-bottom: 16px;
  animation: floatIcon 3s ease-in-out infinite;
}
@keyframes floatIcon { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
.lp-slide-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(22px, 3vw, 38px); font-weight: 700;
  color: #e8edf5; margin-bottom: 8px;
}
.lp-slide-hl { color: #00e5c0; }
.lp-slide-desc { color: #7a8ba8; font-size: 15px; margin-bottom: 24px; max-width: 520px; margin-left: auto; margin-right: auto; }
.lp-feats {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 10px; max-width: 520px; margin: 0 auto;
}
.lp-feat {
  display: flex; align-items: center; gap: 10px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 10px; padding: 12px 14px;
  font-size: 13px; color: #e8edf5; text-align: left;
  transition: all 0.2s;
}
.lp-feat:hover { background: rgba(0,229,192,0.05); border-color: rgba(0,229,192,0.2); }
.lp-feat-check { color: #00e5c0; font-size: 14px; flex-shrink: 0; }

/* DOTS */
.lp-dots { display: flex; gap: 8px; justify-content: center; margin-top: 28px; }
.lp-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: rgba(255,255,255,0.15); cursor: pointer; transition: all 0.2s;
}
.lp-dot.active { background: #00e5c0; width: 24px; border-radius: 4px; }

/* STATS */
.lp-stats {
  display: flex; gap: 40px; justify-content: center; flex-wrap: wrap;
  padding: 32px 0; border-top: 1px solid rgba(255,255,255,0.06);
  margin-top: 24px;
}
.lp-stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 32px; font-weight: 700; color: #e8edf5;
}
.lp-stat-label { font-size: 12px; color: #7a8ba8; margin-top: 2px; }

/* FOOTER */
.lp-footer {
  text-align: center; padding: 24px;
  border-top: 1px solid rgba(255,255,255,0.06);
  font-size: 13px; color: #7a8ba8;
  position: relative; z-index: 1;
}

@keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
@media (max-width: 600px) {
  .lp-nav { padding: 0 5%; }
  .lp-feats { grid-template-columns: 1fr; }
  .lp-stats { gap: 24px; }
}
`;

const LandingPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const timer = setInterval(() => setIndex(prev => (prev + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const slide = slides[index];
  const features = t(slide.featureKeys, { returnObjects: true });

  return (
    <>
      <style>{STYLES}</style>
      <div className="lp-root">
        <div className="lp-orb lp-orb1" />
        <div className="lp-orb lp-orb2" />

        {/* NAV */}
        <nav className="lp-nav">
          <div className="lp-logo" onClick={() => navigate("/")}>
            Exam<span>Prep</span>
          </div>
          <div className="lp-nav-right">
            <select className="lp-lang" value={i18n.language} onChange={e => changeLanguage(e.target.value)}>
              <option value="en">🌐 English</option>
              <option value="hi">हिंदी</option>
              <option value="mr">मराठी</option>
            </select>
            <button className="lp-theme-btn" onClick={() => setDark(!dark)}>
              {dark ? "🌙" : "☀️"}
            </button>
            <button className="lp-btn-ghost" onClick={() => navigate("/login")}>
              {t("landing.login")}
            </button>
            <button className="lp-btn-teal" onClick={() => navigate("/register")}>
              {t("landing.register")}
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="lp-hero">
          <div className="lp-hero-inner">
            <div className="lp-tag">
              <span className="lp-tag-dot" />
              AI-Powered Education Platform
            </div>

            <h1 className="lp-h1">
              Learn Smarter.<br />Score <em>Higher.</em><br />Together.
            </h1>

            <p className="lp-sub">
              Adaptive mock tests, real-time AI feedback, proctored exams, and personalized study plans — built for serious students.
            </p>

            <div className="lp-actions">
              <button className="lp-cta" onClick={() => navigate("/login")}>
                🚀 {t("landing.startPractice")}
              </button>
              <button className="lp-cta-ghost" onClick={() => navigate("/register")}>
                {t("landing.register")} →
              </button>
            </div>

            {/* SLIDE */}
            <div className="lp-slide">
              <div className="lp-slide-emoji">{slide.emoji}</div>
              <div className="lp-slide-title">
                {t(slide.titleKey)} — <span className="lp-slide-hl">{t(slide.highlightKey)}</span>
              </div>
              <p className="lp-slide-desc">{t(slide.descKey)}</p>

              <div className="lp-feats">
                {Array.isArray(features) && features.map((f, i) => (
                  <div key={i} className="lp-feat">
                    <span className="lp-feat-check">✓</span>
                    {f}
                  </div>
                ))}
              </div>

              <div className="lp-dots">
                {slides.map((_, i) => (
                  <div key={i} className={`lp-dot ${i === index ? "active" : ""}`}
                    onClick={() => setIndex(i)} />
                ))}
              </div>
            </div>

            {/* STATS */}
            <div className="lp-stats">
              {[["50K+", "Active Students"], ["2M+", "Tests Taken"], ["98%", "Satisfaction"], ["15+", "Categories"]].map(([num, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div className="lp-stat-num">{num}</div>
                  <div className="lp-stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="lp-footer">{t("landing.footer")}</footer>
      </div>
    </>
  );
};

export default LandingPage;
