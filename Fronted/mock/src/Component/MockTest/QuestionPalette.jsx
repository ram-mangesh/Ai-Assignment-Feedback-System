import { useTranslation } from "react-i18next";

const QuestionPalette = ({
  questions = [],
  currentQ = 0,
  setCurrentQ,
  answers = {},
  review = new Set()
}) => {
  const { t } = useTranslation();

  // 🔹 STATUS COLOR (LOGIC UNCHANGED)
  const getStatusColor = (index) => {
    if (review?.has?.(index) && answers[index] !== undefined)
      return "bg-purple-500 text-white";

    if (review?.has?.(index))
      return "bg-yellow-400 text-black";

    if (answers[index] !== undefined)
      return "bg-green-500 text-white";

    return "bg-white/10 text-slate-300";
  };

  return (
    <div className="w-64 bg-[#0d1526] border border-white/10 p-4 rounded-2xl shadow-xl">

      {/* HEADER */}
      <h3 className="text-sm font-semibold text-white mb-4">
        {t("mock.questions")}
      </h3>

      {/* GRID */}
      <div className="grid grid-cols-5 gap-2">
        {questions.map((_, index) => {
          const isActive = currentQ === index;

          return (
            <button
              key={index}
              onClick={() => setCurrentQ(index)}
              className={`p-2 rounded-lg text-sm font-semibold transition
                ${getStatusColor(index)}
                ${isActive ? "ring-2 ring-[#00e5c0] scale-105" : "hover:bg-white/20"}
              `}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      {/* LEGEND */}
      <div className="mt-4 text-xs text-slate-400 space-y-1">
        <p><span className="inline-block w-3 h-3 bg-green-500 rounded mr-2" /> Answered</p>
        <p><span className="inline-block w-3 h-3 bg-yellow-400 rounded mr-2" /> Marked for review</p>
        <p><span className="inline-block w-3 h-3 bg-purple-500 rounded mr-2" /> Review + answered</p>
        <p><span className="inline-block w-3 h-3 bg-white/20 rounded mr-2" /> Not visited</p>
      </div>
    </div>
  );
};

export default QuestionPalette;