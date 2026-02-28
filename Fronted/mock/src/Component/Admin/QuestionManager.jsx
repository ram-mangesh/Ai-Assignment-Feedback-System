import { useEffect, useState } from "react";
import api from "../Api/axios";
import QuestionForm from "./QuestionForm";
import QuestionList from "./QuestionList";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');

.qm-root { font-family:'DM Sans',sans-serif; color:#e8edf5; }
.qm-card {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.08);
  border-radius:20px;
  padding:32px;
  max-width:1000px;
  margin:0 auto;
}

.qm-header { margin-bottom:24px; }
.qm-title {
  font-family:'Playfair Display',serif;
  font-size:26px;
  font-weight:900;
}
.qm-title em { color:#00e5c0; font-style:italic; }
.qm-sub { color:#7a8ba8; font-size:14px; margin-top:4px; }

.qm-form {
  display:grid;
  grid-template-columns:1fr;
  gap:14px;
  margin-bottom:24px;
}

@media (min-width:768px) {
  .qm-form { grid-template-columns:1fr 1fr 1fr; }
}

.qm-field { display:flex; flex-direction:column; gap:6px; }
.qm-label {
  font-size:11px;
  font-weight:700;
  color:#7a8ba8;
  letter-spacing:.08em;
  text-transform:uppercase;
}

.qm-select {
  padding:12px 14px;
  border-radius:10px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  color:#e8edf5;
  outline:none;
  transition:.2s;
}
.qm-select:focus {
  border-color:rgba(0,229,192,.4);
  background:rgba(0,229,192,.03);
  box-shadow:0 0 0 3px rgba(0,229,192,.08);
}
.qm-select option { background:#0d1526; }
.qm-select:disabled { opacity:.35; cursor:not-allowed; }

.qm-section {
  margin-top:28px;
  border-top:1px solid rgba(255,255,255,.08);
  padding-top:24px;
}
`;

const QuestionManager = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [standardId, setStandardId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [editQuestion, setEditQuestion] = useState(null);

  // 🔹 LOAD STANDARDS
  useEffect(() => {
    api.get("/admin/standards")
      .then(res => setStandards(res.data))
      .catch(() => alert("Failed to load STDs"));
  }, []);

  // 🔹 LOAD SUBJECTS
  const loadSubjects = async (sid) => {
    if (!sid) return;
    const res = await api.get(`/admin/subjects?standardId=${sid}`);
    setSubjects(res.data);

    setSubjectId("");
    setTopics([]);
    setTopicId("");
    setQuestions([]);
    setEditQuestion(null);
  };

  // 🔹 LOAD TOPICS
  const loadTopics = async (sid) => {
    if (!sid) return;
    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data);

    setTopicId("");
    setQuestions([]);
    setEditQuestion(null);
  };

  // 🔹 LOAD QUESTIONS
  const loadQuestions = async (tid) => {
    if (!tid) return;
    const res = await api.get(`/admin/questions?topicId=${tid}`);
    setQuestions(res.data);
  };

  return (
    <>
      <style>{STYLES}</style>

      <div className="qm-root">
        <div className="qm-card">
          <div className="qm-header">
            <h2 className="qm-title">Question <em>Manager</em></h2>
            <p className="qm-sub">Create and manage questions topic-wise</p>
          </div>

          {/* SELECTORS */}
          <div className="qm-form">
            <div className="qm-field">
              <label className="qm-label">Standard</label>
              <select
                className="qm-select"
                value={standardId}
                onChange={e => {
                  setStandardId(e.target.value);
                  loadSubjects(e.target.value);
                }}
              >
                <option value="">Select Standard</option>
                {standards.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="qm-field">
              <label className="qm-label">Subject</label>
              <select
                className="qm-select"
                value={subjectId}
                disabled={!standardId}
                onChange={e => {
                  setSubjectId(e.target.value);
                  loadTopics(e.target.value);
                }}
              >
                <option value="">Select Subject</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="qm-field">
              <label className="qm-label">Topic</label>
              <select
                className="qm-select"
                value={topicId}
                disabled={!subjectId}
                onChange={e => {
                  setTopicId(e.target.value);
                  loadQuestions(e.target.value);
                }}
              >
                <option value="">Select Topic</option>
                {topics.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* FORM */}
          {topicId && (
            <div className="qm-section">
              <QuestionForm
                topicId={Number(topicId)}
                editQuestion={editQuestion}
                setEditQuestion={setEditQuestion}
                refresh={() => loadQuestions(topicId)}
              />
            </div>
          )}

          {/* LIST */}
          {topicId && (
            <div className="qm-section">
              <QuestionList
                questions={questions}
                onEdit={setEditQuestion}
                refresh={() => loadQuestions(topicId)}
              />
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default QuestionManager;