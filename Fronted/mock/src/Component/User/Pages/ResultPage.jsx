import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
.result-root {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  padding: 32px 20px; background: #080e1a;
  font-family: 'DM Sans', sans-serif; color: #e8edf5;
  position: relative; overflow: hidden;
}
.result-orb {
  position: fixed; border-radius: 50%; filter: blur(100px);
  pointer-events: none; z-index: 0;
}
.result-orb1 { width: 400px; height: 400px; background: radial-gradient(circle,rgba(0,229,192,0.09),transparent 70%); top: -80px; left: -80px; }
.result-orb2 { width: 300px; height: 300px; background: radial-gradient(circle,rgba(245,166,35,0.07),transparent 70%); bottom: -60px; right: -60px; }

.result-card {
  width: 100%; max-width: 520px; position: relative; z-index: 1;
  background: #0d1526; border: 1px solid rgba(255,255,255,0.08);
  border-radius: 24px; padding: 36px; box-shadow: 0 32px 80px rgba(0,0,0,0.6);
  animation: cardIn 0.5s ease both;
}
@keyframes cardIn { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }

.result-header { text-align: center; margin-bottom: 28px; }
.result-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; color: #e8edf5; letter-spacing: -0.02em; }
.result-title em { color: #00e5c0; font-style: italic; }

/* SCORE DONUT */
.result-score-wrap { display: flex; justify-content: center; margin-bottom: 24px; }
.result-circle {
  width: 120px; height: 120px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  position: relative; flex-shrink: 0;
}
.result-circle-inner {
  width: 88px; height: 88px; border-radius: 50%;
  background: #0d1526; display: flex; flex-direction: column;
  align-items: center; justify-content: center; position: absolute;
}
.result-pct { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; line-height: 1; }
.result-pct-label { font-size: 10px; color: #7a8ba8; margin-top: 2px; }

.result-pass-badge {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  padding: 10px 20px; border-radius: 12px; font-size: 14px; font-weight: 700;
  margin: 0 auto 24px; width: fit-content;
}
.result-pass { background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.25); color: #00e5c0; }
.result-fail { background: rgba(255,79,123,0.1); border: 1px solid rgba(255,79,123,0.25); color: #ff4f7b; }

.result-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; }
.result-stat {
  padding: 14px 16px; border-radius: 12px;
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); text-align: center;
}
.result-stat-label { font-size: 11px; color: #7a8ba8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }
.result-stat-val { font-size: 22px; font-weight: 700; font-family: 'Playfair Display', serif; }

.result-section { margin-bottom: 20px; }
.result-section-title {
  font-size: 12px; font-weight: 700; color: #7a8ba8; text-transform: uppercase;
  letter-spacing: 0.08em; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
}
.result-topics { display: flex; flex-wrap: wrap; gap: 6px; }
.result-topic-chip {
  padding: 4px 12px; border-radius: 20px; font-size: 12px;
  background: rgba(255,79,123,0.1); color: #ff4f7b; border: 1px solid rgba(255,79,123,0.2);
}
.result-no-weak {
  display: flex; align-items: center; gap: 8px; font-size: 13px;
  color: #00e5c0; padding: 10px 14px;
  background: rgba(0,229,192,0.07); border: 1px solid rgba(0,229,192,0.2); border-radius: 10px;
}

.result-ai-box {
  padding: 16px; border-radius: 12px;
  background: rgba(0,229,192,0.04); border: 1px solid rgba(0,229,192,0.15);
}
.result-ai-label { font-size: 12px; font-weight: 700; color: #00e5c0; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
.result-ai-text { font-size: 13px; color: #b0bec5; line-height: 1.7; }
.result-ai-loading { display: flex; align-items: center; gap: 8px; color: #7a8ba8; font-size: 13px; }
.result-ai-spinner { width: 14px; height: 14px; border-radius: 50%; border: 2px solid rgba(0,229,192,0.2); border-top-color: #00e5c0; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.result-actions { display: flex; gap: 10px; margin-top: 24px; }
.result-btn-back {
  flex: 1; padding: 13px; border-radius: 11px;
  background: transparent; border: 1px solid rgba(255,255,255,0.12);
  color: #e8edf5; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
  cursor: pointer; transition: all 0.2s;
}
.result-btn-back:hover { background: rgba(255,255,255,0.05); }
.result-btn-retry {
  flex: 2; padding: 13px; border-radius: 11px;
  background: #00e5c0; color: #000; border: none;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all 0.25s;
}
.result-btn-retry:hover { background: #00ccaa; transform: translateY(-1px); box-shadow: 0 10px 28px rgba(0,229,192,0.2); }
`;

const Result = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { total = 0, correct = 0, wrong = 0, weakTopics = [], aiRecommendation = "", attemptId = null } = state;
  const [aiText, setAiText] = useState(aiRecommendation);

  const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;
  const isPass = percentage >= 40;

  const circumference = 2 * Math.PI * 54;
  const strokeDash = (percentage / 100) * circumference;

  useEffect(() => {
    if (!attemptId) return;
    let stopped = false;
    const interval = setInterval(async () => {
      try {
        const res = await api.get(`/user/test/ai-result?attemptId=${attemptId}`);
        if (!stopped && res.data?.aiRecommendation?.trim().length > 0) {
          setAiText(res.data.aiRecommendation);
          clearInterval(interval);
        }
      } catch {}
    }, 3000);
    return () => { stopped = true; clearInterval(interval); };
  }, [attemptId]);

  if (!location.state) {
    return (
      <>
        <style>{STYLES}</style>
        <div className="result-root" style={{ color: "#7a8ba8", fontSize: "16px" }}>
          {t("result.noResult")}
        </div>
      </>
    );
  }

  const scoreColor = percentage >= 80 ? "#00e5c0" : percentage >= 60 ? "#f5a623" : percentage >= 40 ? "#60a5fa" : "#ff4f7b";

  return (
    <>
      <style>{STYLES}</style>
      <div className="result-root">
        <div className="result-orb result-orb1" />
        <div className="result-orb result-orb2" />

        <div className="result-card">
          <div className="result-header">
            <h2 className="result-title">Test <em>Result</em></h2>
          </div>

          {/* Score circle */}
          <div className="result-score-wrap">
            <div className="result-circle" style={{ width: 120, height: 120 }}>
              <svg width="120" height="120" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle cx="60" cy="60" r="54" fill="none" stroke={scoreColor} strokeWidth="8"
                  strokeDasharray={`${strokeDash} ${circumference}`} strokeLinecap="round"
                  style={{ transition: "stroke-dasharray 1.2s ease" }} />
              </svg>
              <div className="result-circle-inner">
                <div className="result-pct" style={{ color: scoreColor }}>{percentage}%</div>
                <div className="result-pct-label">Score</div>
              </div>
            </div>
          </div>

          <div className={`result-pass-badge ${isPass ? "result-pass" : "result-fail"}`}>
            {isPass ? t("result.pass") : t("result.needsImprovement")}
          </div>

          <div className="result-grid">
            <div className="result-stat">
              <div className="result-stat-label">{t("result.total")}</div>
              <div className="result-stat-val" style={{ color: "#e8edf5" }}>{total}</div>
            </div>
            <div className="result-stat">
              <div className="result-stat-label">{t("result.score")}</div>
              <div className="result-stat-val" style={{ color: scoreColor }}>{percentage}%</div>
            </div>
            <div className="result-stat">
              <div className="result-stat-label">{t("result.correct")}</div>
              <div className="result-stat-val" style={{ color: "#4ade80" }}>{correct}</div>
            </div>
            <div className="result-stat">
              <div className="result-stat-label">{t("result.wrong")}</div>
              <div className="result-stat-val" style={{ color: "#ff4f7b" }}>{wrong}</div>
            </div>
          </div>

          {/* Weak Topics */}
          <div className="result-section">
            <div className="result-section-title">⚠️ {t("result.weakTopics")}</div>
            {weakTopics.length === 0 ? (
              <div className="result-no-weak">✓ {t("result.noWeakTopics")}</div>
            ) : (
              <div className="result-topics">
                {weakTopics.map((topic, i) => <span key={i} className="result-topic-chip">{topic}</span>)}
              </div>
            )}
          </div>

          {/* AI Recommendation */}
          <div className="result-ai-box">
            <div className="result-ai-label">🤖 {t("result.aiRecommendation")}</div>
            {aiText ? (
              <div className="result-ai-text">{aiText}</div>
            ) : (
              <div className="result-ai-loading">
                <div className="result-ai-spinner" />
                {t("result.aiGenerating")}
              </div>
            )}
          </div>

          <div className="result-actions">
            <button className="result-btn-back" onClick={() => navigate(-1)}>
              ← {t("common.back")}
            </button>
            <button className="result-btn-retry" onClick={() => navigate("/")}>
              🔄 {t("result.retry")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Result;
