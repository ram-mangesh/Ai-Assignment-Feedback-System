import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useTranslation } from "react-i18next";

const COLORS = ["#00e5c0", "#f5a623", "#ff4f7b"];

const STYLES = `
.sdc-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 200px; color: #7a8ba8; font-family: 'DM Sans', sans-serif; gap: 8px;
}
.sdc-tooltip {
  background: #0d1526 !important;
  border: 1px solid rgba(255,255,255,0.1) !important;
  border-radius: 10px !important;
  padding: 10px 14px !important;
  font-family: 'DM Sans', sans-serif !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.5) !important;
}
.sdc-wrap { display: flex; flex-direction: column; align-items: center; }
.sdc-legend { display: flex; gap: 16px; margin-top: 16px; flex-wrap: wrap; justify-content: center; }
.sdc-legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #7a8ba8; font-family: 'DM Sans', sans-serif; }
.sdc-legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
`;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="sdc-tooltip">
        <div style={{ fontSize: "11px", color: "#7a8ba8", marginBottom: "4px" }}>{payload[0].name}</div>
        <div style={{ fontSize: "16px", fontWeight: "700", color: payload[0].payload.fill }}>
          {payload[0].value} attempts
        </div>
      </div>
    );
  }
  return null;
};

const ScoreDonutChart = ({ attempts }) => {
  const { t } = useTranslation();

  if (!attempts || attempts.length === 0) {
    return (
      <>
        <style>{STYLES}</style>
        <div className="sdc-empty">
          <div style={{ fontSize: "32px" }}>🍩</div>
          <div style={{ fontSize: "13px" }}>{t("charts.noDistribution")}</div>
        </div>
      </>
    );
  }

  const distribution = [
    { name: t("charts.excellent"), value: attempts.filter(a => a.scorePercent >= 80).length },
    { name: t("charts.good"), value: attempts.filter(a => a.scorePercent >= 60 && a.scorePercent < 80).length },
    { name: t("charts.needsImprovement"), value: attempts.filter(a => a.scorePercent < 60).length },
  ];

  const avgScore = Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length);

  return (
    <>
      <style>{STYLES}</style>
      <div className="sdc-wrap">
        <div style={{ width: "100%", height: 220, position: "relative" }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={distribution}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                cornerRadius={6}
                startAngle={90}
                endAngle={-270}
                isAnimationActive
                animationDuration={900}
              >
                {distribution.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} fillOpacity={0.9} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center", pointerEvents: "none",
          }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "28px", fontWeight: "900", color: "#00e5c0", lineHeight: 1
            }}>{avgScore}%</div>
            <div style={{ fontSize: "10px", color: "#7a8ba8", marginTop: "3px" }}>{t("charts.avgScore")}</div>
          </div>
        </div>
        <div className="sdc-legend">
          {distribution.map((item, i) => (
            <div key={i} className="sdc-legend-item">
              <div className="sdc-legend-dot" style={{ background: COLORS[i] }} />
              <span>{item.name} ({item.value})</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ScoreDonutChart;
