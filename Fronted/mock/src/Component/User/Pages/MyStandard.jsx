import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import { useTranslation } from "react-i18next";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
.mys-root { font-family: 'DM Sans', sans-serif; color: #e8edf5; }
.mys-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; color: #e8edf5; letter-spacing: -0.02em; margin-bottom: 6px; }
.mys-title em { color: #00e5c0; font-style: italic; }
.mys-sub { color: #7a8ba8; font-size: 14px; margin-bottom: 28px; }

.mys-card {
  max-width: 420px; background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 20px; padding: 28px; cursor: pointer; transition: all 0.25s;
  position: relative; overflow: hidden;
}
.mys-card::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle at 90% 10%, rgba(0,229,192,0.07), transparent 60%);
  pointer-events: none;
}
.mys-card:hover { border-color: rgba(0,229,192,0.3); transform: translateY(-3px); box-shadow: 0 12px 36px rgba(0,0,0,0.4); }

.mys-icon-row { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
.mys-icon {
  width: 52px; height: 52px; border-radius: 14px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.2);
  display: flex; align-items: center; justify-content: center; font-size: 24px;
}
.mys-card-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #e8edf5; }
.mys-card-sub { font-size: 13px; color: #7a8ba8; margin-top: 3px; }

.mys-cta {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.06); margin-top: 16px;
}
.mys-cta-text { font-size: 13px; color: #00e5c0; font-weight: 600; }
.mys-cta-arrow {
  width: 34px; height: 34px; border-radius: 9px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.2);
  display: flex; align-items: center; justify-content: center;
  color: #00e5c0; font-size: 14px; transition: all 0.2s;
}
.mys-card:hover .mys-cta-arrow { background: rgba(0,229,192,0.2); transform: translateX(2px); }
.mys-empty { color: #7a8ba8; font-size: 14px; padding: 24px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.07); border-radius: 14px; }
`;

const MyStandard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [standard, setStandard] = useState(null);
  const standardId = localStorage.getItem("standardId");

  useEffect(() => {
    if (!standardId) return;
    api.get(`/api/user/standard/${standardId}`)
      .then(res => setStandard(res.data))
      .catch(() => setStandard(null));
  }, [standardId]);

  return (
    <>
      <style>{STYLES}</style>
      <UserLayout>
        <div className="mys-root">
          <h2 className="mys-title">My <em>Standard</em></h2>
          <p className="mys-sub">{t("standard.myStandard") || "Your assigned standard and subjects."}</p>

          {!standard ? (
            <div className="mys-empty">
              {t("standard.notAssigned") || "No standard assigned. Contact your administrator."}
            </div>
          ) : (
            <div className="mys-card" onClick={() => navigate(`/standard/${standard.id}`)}>
              <div className="mys-icon-row">
                <div className="mys-icon">📚</div>
                <div>
                  <div className="mys-card-title">{standard.name}</div>
                  <div className="mys-card-sub">{standard.subjectCount || "—"} subjects available</div>
                </div>
              </div>
              <div className="mys-cta">
                <span className="mys-cta-text">{t("standard.viewSubjects") || "View all subjects"}</span>
                <div className="mys-cta-arrow">→</div>
              </div>
            </div>
          )}
        </div>
      </UserLayout>
    </>
  );
};

export default MyStandard;
