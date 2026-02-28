import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { trackAttempt } from "./trackAttempt";
import useTextToSpeech from "../hooks/useTextToSpeech";

const QuestionPanel = ({
  question,
  index,
  sessionId,
  answers,
  setAnswers,
  analytics,
  triggerAnalysis
}) => {
  const { t } = useTranslation();
  const startTimeRef = useRef(Date.now());
  const optionChangesRef = useRef(0);
  useTextToSpeech(); // untouched

  const selectOption = async (optIndex) => {
    if (answers[question.id] !== undefined) {
      optionChangesRef.current += 1;
    }

    setAnswers(prev => ({
      ...prev,
      [question.id]: optIndex
    }));

    const timeSpent =
      Math.floor((Date.now() - startTimeRef.current) / 1000);

    await trackAttempt(
      {
        sessionId,
        questionId: question.id,
        timeSpent,
        optionChanges: optionChangesRef.current,
        revisits: 0,
        answeredCorrect: question.correct === optIndex
      },
      triggerAnalysis
    );
  };

  useEffect(() => {
    startTimeRef.current = Date.now();
    optionChangesRef.current = 0;
  }, [question.id]);

  return (
    <div className="flex-1 bg-[#0d1526] border border-white/10 rounded-2xl p-6">

      {/* WARNING */}
      {analytics?.mistakeRisk && (
        <p className="text-red-400 text-sm mb-3 animate-pulse">
          ⚠️ {t("mock.carelessWarning")}
        </p>
      )}

      {/* QUESTION */}
      <h3 className="text-lg font-semibold text-white mb-5">
        {t("mock.question")} {index + 1}. {question.question}
      </h3>

      {/* OPTIONS */}
      {question.options.map((opt, i) => {
        const selected = answers[question.id] === i;

        return (
          <button
            key={i}
            onClick={() => selectOption(i)}
            className={`w-full text-left px-4 py-3 rounded-xl mb-3 border transition
              ${
                selected
                  ? "bg-[#00e5c0] text-black border-[#00e5c0]"
                  : "bg-[#0b1020] text-slate-200 border-white/10 hover:bg-white/10"
              }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};

export default QuestionPanel;