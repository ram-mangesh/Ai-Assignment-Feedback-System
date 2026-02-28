import { useTranslation } from "react-i18next";

const TestHeader = ({ examName, duration, onTimeUp, analytics }) => {
  const { t } = useTranslation();

  return (
    <div
      className={`px-6 py-4 flex justify-between items-center
      ${analytics?.showCalmUI ? "bg-[#0d1526]" : "bg-[#0b1020]"}
      border-b border-white/10 text-white`}
    >
      <h1 className="text-lg font-bold">
        {examName}
      </h1>

      <p className="text-sm text-slate-300">
        {t("progress.readiness", { defaultValue: "Readiness" })}:
        <strong className="ml-2 text-[#00e5c0]">
          {analytics?.readiness ?? 50}%
        </strong>
      </p>

      {analytics?.strategyWarning && (
        <p className="text-yellow-400 text-sm">
          ⚠️ {t("mock.strategyRisk", { defaultValue: "Strategy Risk" })}
        </p>
      )}
    </div>
  );
};

export default TestHeader;