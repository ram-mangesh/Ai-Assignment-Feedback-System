import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Area, AreaChart,
} from "recharts";
import { useTranslation } from "react-i18next";

const STYLES = `
.pc-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  height: 200px; color: #7a8ba8; font-family: 'DM Sans', sans-serif; gap: 8px;
}
.pc-empty-icon { font-size: 32px; }
.pc-empty-text { font-size: 13px; }
.pc-tooltip {
  background: #0d1526 !important;
  border: 1px solid rgba(0,229,192,0.25) !important;
  border-radius: 10px !important;
  padding: 10px 14px !important;
  font-family: 'DM Sans', sans-serif !important;
  box-shadow: 0 8px 24px rgba(0,0,0,0.5) !important;
}
.pc-tooltip-label { font-size: 11px; color: #7a8ba8; margin-bottom: 4px; }
.pc-tooltip-val { font-size: 16px; font-weight: 700; color: #00e5c0; }
`;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="pc-tooltip">
        <div className="pc-tooltip-label">{label}</div>
        <div className="pc-tooltip-val">{payload[0].value}%</div>
      </div>
    );
  }
  return null;
};

const ProgressChart = ({ data }) => {
  const { t } = useTranslation();

  if (!data || data.length === 0) {
    return (
      <>
        <style>{STYLES}</style>
        <div className="pc-empty">
          <div className="pc-empty-icon">📈</div>
          <div className="pc-empty-text">{t("charts.noData")}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{STYLES}</style>
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00e5c0" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#00e5c0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
            <XAxis
              dataKey="date"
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
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#00e5c0"
              strokeWidth={3}
              fill="url(#scoreGrad)"
              dot={{ r: 4, fill: "#00e5c0", strokeWidth: 0 }}
              activeDot={{ r: 7, fill: "#00e5c0", stroke: "rgba(0,229,192,0.3)", strokeWidth: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default ProgressChart;
