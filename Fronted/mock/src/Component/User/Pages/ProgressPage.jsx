import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";
import ProgressChart from "./ProgressChart";
import TopicWiseChart from "./TopicWiseChart";
import ScoreDonutChart from "./ScoreDonutChart";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');
.pp-root { font-family: 'DM Sans', sans-serif; color: #e8edf5; }
.pp-header { margin-bottom: 32px; }
.pp-title { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; color: #e8edf5; letter-spacing: -0.02em; }
.pp-title em { color: #00e5c0; font-style: italic; }
.pp-sub { color: #7a8ba8; font-size: 14px; margin-top: 4px; }

.pp-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
.pp-stat {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px; padding: 20px 24px; transition: all 0.2s;
}
.pp-stat:hover { border-color: rgba(0,229,192,0.2); transform: translateY(-2px); }
.pp-stat-label { font-size: 12px; font-weight: 600; color: #7a8ba8; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
.pp-stat-val { font-family: 'Playfair Display', serif; font-size: 38px; font-weight: 900; line-height: 1; }
.pp-stat-sub { font-size: 12px; color: #7a8ba8; margin-top: 6px; }

.pp-chart-card {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px; padding: 24px; margin-bottom: 16px;
}
.pp-chart-title { font-size: 15px; font-weight: 700; color: #e8edf5; margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }
.pp-chart-title-dot { width: 8px; height: 8px; border-radius: 50%; background: #00e5c0; }

@media (max-width: 768px) { .pp-stats { grid-template-columns: 1fr; } }
`;

const ProgressPage = () => {
  const { t } = useTranslation();
  const [attemptsRaw, setAttemptsRaw] = useState([]);

  useEffect(() => {
    api.get("/user/test/attempts").then(res => setAttemptsRaw(res.data)).catch(() => {});
  }, []);

  const totalAttempts = attemptsRaw.length;
  const avgScore = totalAttempts === 0 ? 0 : Math.round(attemptsRaw.reduce((s, a) => s + a.scorePercent, 0) / totalAttempts);
  const bestScore = totalAttempts === 0 ? 0 : Math.max(...attemptsRaw.map(a => a.scorePercent));

  const progressData = attemptsRaw.map(a => ({
    date: new Date(a.attemptedAt).toLocaleDateString(),
    score: a.scorePercent
  }));

  const topicMap = {};
  attemptsRaw.forEach(a => {
    if (!topicMap[a.topic]) topicMap[a.topic] = { total: 0, count: 0 };
    topicMap[a.topic].total += a.scorePercent;
    topicMap[a.topic].count++;
  });
  const topicWiseData = Object.entries(topicMap).map(([topic, val]) => ({
    topic, avgScore: Math.round(val.total / val.count)
  }));

  const stats = [
    { label: t("progress.attempts"), icon: "📝", value: totalAttempts, sub: "tests completed", color: "#60a5fa" },
    { label: t("progress.averageScore"), icon: "📊", value: `${avgScore}%`, sub: "across all tests", color: "#00e5c0" },
    { label: t("progress.bestScore"), icon: "🏆", value: `${bestScore}%`, sub: "personal best", color: "#f5a623" },
  ];

  return (
    <>
      <style>{STYLES}</style>
      <div className="pp-root">
        <div className="pp-header">
          <h2 className="pp-title">Your <em>Progress</em></h2>
          <p className="pp-sub">Track your performance over time and identify areas to improve.</p>
        </div>

        <div className="pp-stats">
          {stats.map(s => (
            <div key={s.label} className="pp-stat">
              <div className="pp-stat-label">{s.icon} {s.label}</div>
              <div className="pp-stat-val" style={{ color: s.color }}>{s.value}</div>
              <div className="pp-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="pp-chart-card">
          <div className="pp-chart-title">
            <span className="pp-chart-title-dot" />
            {t("progress.scoreOverTime")}
          </div>
          <ProgressChart data={progressData} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className="pp-chart-card">
            <div className="pp-chart-title">
              <span className="pp-chart-title-dot" style={{ background: "#f5a623" }} />
              {t("progress.scoreDistribution")}
            </div>
            <ScoreDonutChart attempts={attemptsRaw} />
          </div>
          <div className="pp-chart-card">
            <div className="pp-chart-title">
              <span className="pp-chart-title-dot" style={{ background: "#4ade80" }} />
              {t("progress.topicWise")}
            </div>
            <TopicWiseChart data={topicWiseData} />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProgressPage;
