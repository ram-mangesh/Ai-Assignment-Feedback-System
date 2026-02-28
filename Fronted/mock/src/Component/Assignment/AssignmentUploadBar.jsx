import { useState } from "react";

const AssignmentUploadBar = ({ assignmentId, onCompleted }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  // 🔹 FAKE ATTEMPTS
  const maxAttempts = 3;
  const [attempts, setAttempts] = useState(0);

  // 🔹 FAKE DUE DATE
  const dueDate = "2026-03-05";

  const getDueDateStatus = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.ceil(
      (due - today) / (1000 * 60 * 60 * 24)
    );

    if (diffDays > 0)
      return { text: `⏳ ${diffDays} days left`, color: "text-yellow-400" };
    if (diffDays === 0)
      return { text: "❗ Due today", color: "text-orange-400" };
    return { text: "❌ Overdue", color: "text-red-400" };
  };

  const dueStatus = getDueDateStatus(dueDate);

  // 🔹 FAKE RUBRIC AI
  const runFakeRubricAI = () => {
    const rubrics = [
      { criteria: "Concept Understanding", maxScore: 40 },
      { criteria: "Explanation Clarity", maxScore: 30 },
      { criteria: "Examples / Application", maxScore: 20 },
      { criteria: "Structure & Language", maxScore: 10 },
    ];

    let totalScore = 0;

    const rubricScores = rubrics.map((r) => {
      const score = Math.floor(Math.random() * (r.maxScore + 1));
      totalScore += score;
      return {
        criteria: r.criteria,
        score,
        maxScore: r.maxScore,
        feedback:
          score >= r.maxScore * 0.7
            ? "Good performance"
            : "Needs improvement",
      };
    });

    return {
      status: totalScore >= 60 ? "CORRECT" : "INCORRECT",
      totalScore,
      rubricScores,
    };
  };

  // 🔹 ONE WAY UPLOAD
  const uploadAssignment = () => {
    if (!file) return alert("Select a file");
    if (attempts >= maxAttempts) return;

    setLoading(true);
    setAiResult(null);

    setTimeout(() => {
      const result = runFakeRubricAI();
      setAiResult(result);
      setAttempts((prev) => prev + 1);

      if (result.status === "CORRECT") {
        onCompleted && onCompleted();
      }

      setLoading(false);
    }, 2000);
  };

  return (
    <div className="mt-4 p-4 rounded-2xl border border-white/10 bg-[#0b1020]">

      {/* ⏳ DUE DATE */}
      <div className={`text-sm font-semibold ${dueStatus.color}`}>
        {dueStatus.text}
      </div>

      {/* 🔁 ATTEMPTS */}
      <div className="mt-1 text-sm text-slate-400">
        Attempts: <b className="text-white">{attempts}</b> / {maxAttempts}
      </div>

      {/* FILE + BUTTON */}
      <div className="mt-3 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          disabled={loading || attempts >= maxAttempts}
          className="block w-full text-sm text-slate-300
            file:mr-3 file:px-4 file:py-2 file:rounded-xl
            file:border-0 file:bg-[#00e5c0] file:text-black
            file:font-semibold cursor-pointer"
        />

        <button
          onClick={uploadAssignment}
          disabled={loading || attempts >= maxAttempts}
          className="px-5 py-2 rounded-xl font-semibold
            bg-[#00e5c0] text-black
            hover:bg-[#00ccaa] transition
            disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Evaluating..." : "Upload"}
        </button>
      </div>

      {/* LOCK MESSAGE */}
      {attempts >= maxAttempts && (
        <p className="mt-3 text-sm text-red-400">
          🔒 Maximum attempts reached
        </p>
      )}

      {/* RESULT */}
      {aiResult && (
        <div className="mt-5 rounded-xl bg-[#0d1526] border border-white/10 p-4">

          <p className="text-sm font-semibold text-slate-300">
            🤖 Result:
            <span
              className={`ml-2 font-bold ${
                aiResult.status === "CORRECT"
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {aiResult.status}
            </span>
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Total Score:{" "}
            <b className="text-white">
              {aiResult.totalScore}/100
            </b>
          </p>

          <div className="mt-4 space-y-3">
            {aiResult.rubricScores.map((r, i) => (
              <div key={i}>
                <p className="text-sm font-medium text-slate-200">
                  {r.criteria}: {r.score}/{r.maxScore}
                </p>

                <div className="w-full bg-white/10 rounded-full h-2 mt-1">
                  <div
                    className="bg-[#00e5c0] h-2 rounded-full"
                    style={{
                      width: `${(r.score / r.maxScore) * 100}%`,
                    }}
                  />
                </div>

                <p className="text-xs text-slate-400 mt-1">
                  {r.feedback}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentUploadBar;