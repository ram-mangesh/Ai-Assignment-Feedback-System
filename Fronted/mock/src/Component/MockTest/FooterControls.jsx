import { useTranslation } from "react-i18next";

const FooterControls = ({
  currentQ,
  total,
  setCurrentQ,
  review,
  setReview,
  onSubmit
}) => {
  const { t } = useTranslation();

  const markForReview = () => {
    setReview(prev => new Set([...prev, currentQ]));
    if (currentQ < total - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  return (
    <div className="bg-[#0d1526] border-t border-white/10 px-6 py-4 flex justify-between items-center">

      <button
        disabled={currentQ === 0}
        onClick={() => setCurrentQ(currentQ - 1)}
        className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 disabled:opacity-40"
      >
        {t("mock.previous")}
      </button>

      <button
        onClick={markForReview}
        className="px-5 py-2 rounded-lg bg-yellow-500/20 text-yellow-300 font-semibold"
      >
        {t("mock.markForReview")}
      </button>

      <button
        disabled={currentQ === total - 1}
        onClick={() => setCurrentQ(currentQ + 1)}
        className="px-4 py-2 rounded-lg bg-white/5 text-slate-300 disabled:opacity-40"
      >
        {t("mock.next")}
      </button>

      <button
        onClick={onSubmit}
        className="px-6 py-2 rounded-lg bg-red-500 text-white font-bold"
      >
        {t("mock.submit")}
      </button>
    </div>
  );
};

export default FooterControls;