import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { useTranslation } from "react-i18next";

const STYLES = `
.twc-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 200px; color: #7a8ba8; font-family: 'DM Sans', sans-serif; gap: 8px;
}
.twc-empty-icon { font-size: 32px; }
.twc-tooltip {
  background: #0d1526 !important;
  border: 1px solid rgba(74,222,128,0.25) !important;
  border-radius: 10px !important;
  padding: 10px 14px !important;
  font-family: 'DM Sans', sans-serif !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.5) !important;
}
.twc-tooltip-label { font-size: 11px; color: #7a8ba8; margin-bottom: 4px; }
.twc-tooltip-val { font-size: 16px; font-weight: 700; color: #4ade80; }
`;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="twc-tooltip">
        <div className="twc-tooltip-label">{label}</div>
        <div className="twc-tooltip-val">{payload[0].value}%</div>
      </div>
    );
  }
  return null;
};

const getBarColor = (score) => {
  if (score >= 80) return "#4ade80";
  if (score >= 60) return "#00e5c0";
  if (score >= 40) return "#f5a623";
  return "#ff4f7b";
};

const TopicWiseChart = ({ data }) => {
  const { t } = useTranslation();

  if (!data || data.length === 0) {
    return (
      <>
        <style>{STYLES}</style>
        <div className="twc-empty">
          <div className="twc-empty-icon">📊</div>
          <div style={{ fontSize: "13px" }}>{t("charts.noTopicData")}</div>
        </div>
      </>
    );
  }

  const sorted = [...data].sort((a, b) => a.avgScore - b.avgScore);

  return (
    <>
      <style>{STYLES}</style>
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={sorted} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="topic"
              tick={{ fill: "#7a8ba8", fontSize: 11, fontFamily: "DM Sans" }}
              axisLine={{ stroke: "rgba(255,255,255,0.06)" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "#7a8ba8", fontSize: 11, fontFamily: "DM Sans" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="avgScore" radius={[8, 8, 0, 0]} barSize={36} isAnimationActive animationDuration={800}>
              {sorted.map((entry, index) => (
                <Cell key={index} fill={getBarColor(entry.avgScore)} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default TopicWiseChart;
