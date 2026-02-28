import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserLayout from "../User/UserLayout";

const RealExamRankingPage = () => {
  const standardId = localStorage.getItem("standardId");

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ===============================
     LOAD RANKING BY STANDARD
     =============================== */
  useEffect(() => {
    if (!standardId) {
      setError("Standard not found");
      setLoading(false);
      return;
    }

    api
      .get(`/real-exam/ranking/standard?standardId=${standardId}`)
      .then(res => {
        setRows(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch(err => {
        console.error("Ranking API error:", err);
        setError("Failed to load ranking");
        setRows([]);
      })
      .finally(() => setLoading(false));
  }, [standardId]);

  /* ===============================
     SAFE TIME FORMATTER
     =============================== */
  const formatTime = (seconds) => {
    if (seconds === null || seconds === undefined) return "—";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  return (
    <UserLayout>
      <div className="max-w-6xl mx-auto px-4 py-8 text-slate-200">

        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">
            🏆 Real Exam Rankings
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Performance leaderboard for your standard
          </p>
        </div>

        {/* STATES */}
        {loading && (
          <div className="text-slate-400">Loading ranking...</div>
        )}

        {error && (
          <div className="text-red-400">{error}</div>
        )}

        {/* TABLE */}
        {!loading && rows.length > 0 && (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0d1526] shadow-xl">
            <table className="w-full text-sm">
              <thead className="bg-[#0b1020] text-slate-300">
                <tr>
                  <th className="px-4 py-3 text-left">Rank</th>
                  <th className="px-4 py-3 text-left">Student</th>
                  <th className="px-4 py-3 text-center">Total</th>
                  <th className="px-4 py-3 text-center">Correct</th>
                  <th className="px-4 py-3 text-center">Wrong</th>
                  <th className="px-4 py-3 text-center">Score %</th>
                  <th className="px-4 py-3 text-center">Time</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r, index) => (
                  <tr
                    key={index}
                    className="border-t border-white/5 hover:bg-white/5 transition"
                  >
                    <td className="px-4 py-3 font-bold text-[#00e5c0]">
                      #{r.rank}
                    </td>
                    <td className="px-4 py-3 text-white">
                      👤 {r.userName}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {r.total}
                    </td>
                    <td className="px-4 py-3 text-center text-green-400 font-semibold">
                      {r.correct}
                    </td>
                    <td className="px-4 py-3 text-center text-red-400 font-semibold">
                      {r.wrong}
                    </td>
                    <td className="px-4 py-3 text-center font-semibold text-sky-400">
                      {Number(r.scorePercent).toFixed(1)}%
                    </td>
                    <td className="px-4 py-3 text-center text-slate-400">
                      {formatTime(r.timeTakenSeconds)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* EMPTY */}
        {!loading && rows.length === 0 && !error && (
          <div className="mt-6 text-slate-400">
            No ranking data available
          </div>
        )}

      </div>
    </UserLayout>
  );
};

export default RealExamRankingPage;