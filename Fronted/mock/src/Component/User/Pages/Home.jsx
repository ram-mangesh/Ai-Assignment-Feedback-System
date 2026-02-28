import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import StandardCard from "../Component/StandardCard";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
.home-root { font-family: 'DM Sans', sans-serif; color: #e8edf5; }
.home-header { margin-bottom: 32px; }
.home-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; color: #e8edf5; letter-spacing: -0.02em; }
.home-title em { color: #00e5c0; font-style: italic; }
.home-sub { color: #7a8ba8; font-size: 14px; margin-top: 6px; }

.home-loading {
  display: flex; align-items: center; gap: 12px;
  padding: 40px; color: #7a8ba8; font-size: 14px;
}
.home-spinner {
  width: 20px; height: 20px; border-radius: 50%;
  border: 2px solid rgba(0,229,192,0.2); border-top-color: #00e5c0;
  animation: h-spin 0.8s linear infinite;
}
@keyframes h-spin { to { transform: rotate(360deg); } }
.home-error {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px; background: rgba(255,79,123,0.07);
  border: 1px solid rgba(255,79,123,0.2); border-radius: 12px;
  color: #ff4f7b; font-size: 14px;
}
.home-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 900px) { .home-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .home-grid { grid-template-columns: 1fr; } }

/* Quick stats strip */
.home-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 28px; }
.home-stat {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px; padding: 16px 20px; transition: all 0.2s;
}
.home-stat:hover { border-color: rgba(0,229,192,0.18); transform: translateY(-1px); }
.home-stat-icon { font-size: 20px; margin-bottom: 8px; }
.home-stat-val { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700; color: #00e5c0; line-height: 1; }
.home-stat-label { font-size: 11px; color: #7a8ba8; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.06em; }
@media (max-width: 768px) { .home-stats { grid-template-columns: 1fr 1fr; } }
`;

const Home = () => {
  const [standard, setStandard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const standardId = localStorage.getItem("standardId");
    if (!standardId || standardId === "null" || standardId === "undefined") {
      setLoading(false); return;
    }
    api.get(`/user/standard/${standardId}`)
      .then(res => { if (res.data) setStandard(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const name = localStorage.getItem("name") || "Student";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <>
      <style>{STYLES}</style>
      <UserLayout>
        <div className="home-root">
          

          <h3 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "18px",
            fontWeight: "700", color: "#e8edf5", marginBottom: "16px"
          }}>Your Standard</h3>

          {loading && (
            <div className="home-loading">
              <div className="home-spinner" />
              Loading your standard...
            </div>
          )}

          {!loading && !standard && (
            <div className="home-error">
              ⚠️ Standard not found. Please contact your administrator.
            </div>
          )}

          {standard && (
            <div className="home-grid">
              <StandardCard standard={standard} />
            </div>
          )}
        </div>
      </UserLayout>
    </>
  );
};

export default Home;
