import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
.test-root { font-family: 'DM Sans', sans-serif; color: #e8edf5; max-width: 720px; margin: 0 auto; }
.test-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 28px; padding-bottom: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}
.test-progress-label { font-size: 12px; color: #7a8ba8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
.test-progress-val { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #e8edf5; margin-top: 2px; }
.test-progress-val em { color: #00e5c0; }
.test-progress-track { width: 200px; height: 4px; background: rgba(255,255,255,0.07); border-radius: 2px; overflow: hidden; }
.test-progress-fill { height: 100%; background: linear-gradient(90deg, #00e5c0, #00b89a); border-radius: 2px; transition: width 0.4s ease; }
.test-score-pill {
  padding: 6px 16px; border-radius: 20px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.2);
  color: #00e5c0; font-size: 13px; font-weight: 700;
}

.test-card {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 20px; padding: 32px; margin-bottom: 20px;
}
.test-qnum { font-size: 11px; color: #7a8ba8; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 12px; }
.test-question { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #e8edf5; line-height: 1.4; }

.test-options { display: flex; flex-direction: column; gap: 10px; }
.test-opt {
  padding: 14px 18px; border-radius: 12px;
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);
  color: #e8edf5; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
  cursor: pointer; text-align: left; transition: all 0.2s; width: 100%;
  display: flex; align-items: center; gap: 12px;
}
.test-opt:hover { background: rgba(0,229,192,0.07); border-color: rgba(0,229,192,0.3); color: #00e5c0; transform: translateX(3px); }
.test-opt-letter {
  width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: #7a8ba8; transition: all 0.2s;
}
.test-opt:hover .test-opt-letter { background: rgba(0,229,192,0.15); border-color: rgba(0,229,192,0.3); color: #00e5c0; }

.test-loading {
  display: flex; align-items: center; justify-content: center;
  min-height: 60vh; color: #7a8ba8; font-size: 14px; gap: 12px;
}
.test-spinner { width: 24px; height: 24px; border-radius: 50%; border: 2px solid rgba(0,229,192,0.2); border-top-color: #00e5c0; animation: t-spin 0.8s linear infinite; }
@keyframes t-spin { to { transform: rotate(360deg); } }
`;

const LETTERS = ["A", "B", "C", "D", "E"];

const TestPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    api.get(`/user/questions?topicId=${topicId}`).then(res => setQuestions(res.data));
  }, [topicId]);

  const answer = (i) => {
    const newScore = i === questions[index].correct ? score + 1 : score;
    if (index + 1 < questions.length) {
      setScore(newScore);
      setIndex(index + 1);
    } else {
      navigate("/result", { state: { score: newScore, total: questions.length } });
    }
  };

  if (!questions.length) {
    return (
      <>
        <style>{STYLES}</style>
        <UserLayout>
          <div className="test-loading">
            <div className="test-spinner" />
            Loading questions...
          </div>
        </UserLayout>
      </>
    );
  }

  const pct = Math.round((index / questions.length) * 100);

  return (
    <>
      <style>{STYLES}</style>
      <UserLayout>
        <div className="test-root">
          <div className="test-header">
            <div>
              <div className="test-progress-label">Question</div>
              <div className="test-progress-val">
                <em>{index + 1}</em> / {questions.length}
              </div>
            </div>
            <div style={{ flex: 1, maxWidth: "200px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontSize: "11px", color: "#7a8ba8" }}>Progress</span>
                <span style={{ fontSize: "11px", color: "#00e5c0", fontWeight: "700" }}>{pct}%</span>
              </div>
              <div className="test-progress-track">
                <div className="test-progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="test-score-pill">🏆 {score} pts</div>
          </div>

          <div className="test-card">
            <div className="test-qnum">Question {index + 1} of {questions.length}</div>
            <div className="test-question">{questions[index].question}</div>
          </div>

          <div className="test-options">
            {questions[index].options.map((opt, i) => (
              <button key={i} className="test-opt" onClick={() => answer(i)}>
                <span className="test-opt-letter">{LETTERS[i]}</span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      </UserLayout>
    </>
  );
};

export default TestPage;
