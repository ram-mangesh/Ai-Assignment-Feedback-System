import { useEffect, useState } from "react";
import api from "../Api/axios";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');

.tm-root { font-family:'DM Sans',sans-serif; color:#e8edf5; }
.tm-card {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.08);
  border-radius:20px;
  padding:32px;
  max-width:700px;
  margin:0 auto;
}
.tm-header { margin-bottom:24px; }
.tm-title {
  font-family:'Playfair Display',serif;
  font-size:26px;
  font-weight:900;
}
.tm-title em { color:#00e5c0; font-style:italic; }
.tm-sub { color:#7a8ba8; font-size:14px; margin-top:4px; }

.tm-form { display:flex; flex-direction:column; gap:14px; }
.tm-field { display:flex; flex-direction:column; gap:6px; }
.tm-label {
  font-size:11px;
  font-weight:700;
  color:#7a8ba8;
  letter-spacing:.08em;
  text-transform:uppercase;
}

.tm-select, .tm-input {
  padding:12px 14px;
  border-radius:10px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  color:#e8edf5;
  outline:none;
  transition:.2s;
}
.tm-select:focus, .tm-input:focus {
  border-color:rgba(0,229,192,.4);
  background:rgba(0,229,192,.03);
  box-shadow:0 0 0 3px rgba(0,229,192,.08);
}
.tm-select option { background:#0d1526; }
.tm-select:disabled, .tm-input:disabled {
  opacity:.35;
  cursor:not-allowed;
}

.tm-btn {
  margin-top:6px;
  padding:13px;
  border-radius:11px;
  background:#00e5c0;
  color:#000;
  font-weight:700;
  cursor:pointer;
  transition:.25s;
}
.tm-btn:hover:not(:disabled) {
  background:#00ccaa;
  transform:translateY(-1px);
  box-shadow:0 10px 28px rgba(0,229,192,.2);
}
.tm-btn:disabled { opacity:.3; cursor:not-allowed; }

.tm-list {
  margin-top:28px;
  display:flex;
  flex-direction:column;
  gap:12px;
}
.tm-item {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.07);
  border-radius:14px;
  padding:16px;
  display:flex;
  justify-content:space-between;
  align-items:center;
}
.tm-item-name { font-weight:600; }
.tm-actions button {
  margin-left:12px;
  font-size:13px;
  cursor:pointer;
}
.tm-delete { color:#ff4f7b; }
`;

const TopicManager = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);

  const [standardId, setStandardId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // LOAD STANDARDS
  useEffect(() => {
    api.get("/admin/standards")
      .then(res => setStandards(res.data))
      .catch(() => setStandards([]));
  }, []);

  // LOAD SUBJECTS
  const loadSubjects = async (sid) => {
    setStandardId(sid);
    setSubjectId("");
    setTopics([]);
    if (!sid) return;
    const res = await api.get(`/admin/subjects?standardId=${sid}`);
    setSubjects(res.data);
  };

  // LOAD TOPICS
  const loadTopics = async (subId) => {
    setSubjectId(subId);
    if (!subId) return;
    const res = await api.get(`/admin/topics?subjectId=${subId}`);
    setTopics(res.data);
  };

  // SAVE
  const submit = async () => {
    if (!subjectId || !name.trim()) {
      alert("Fill all required fields");
      return;
    }

    if (editId) {
      await api.put(`/admin/topics/${editId}`, { name, subjectId });
      alert("✅ Topic updated");
    } else {
      await api.post("/admin/topics", { name, subjectId });
      alert("✅ Topic added");
    }

    setName("");
    setEditId(null);
    loadTopics(subjectId);
  };

  // DELETE
  const remove = async (id) => {
    if (!window.confirm("Delete this topic?")) return;
    await api.delete(`/admin/topics/${id}`);
    loadTopics(subjectId);
  };

  return (
    <>
      <style>{STYLES}</style>

      <div className="tm-root">
        <div className="tm-card">
          <div className="tm-header">
            <h2 className="tm-title">Topic <em>Manager</em></h2>
            <p className="tm-sub">Create and manage topics under subjects</p>
          </div>

          <div className="tm-form">
            <div className="tm-field">
              <label className="tm-label">Standard</label>
              <select className="tm-select" onChange={e => loadSubjects(e.target.value)}>
                <option value="">Select Standard</option>
                {standards.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="tm-field">
              <label className="tm-label">Subject</label>
              <select
                className="tm-select"
                disabled={!standardId}
                onChange={e => loadTopics(e.target.value)}
              >
                <option value="">Select Subject</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="tm-field">
              <label className="tm-label">Topic Name</label>
              <input
                className="tm-input"
                placeholder="Enter topic name"
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={!subjectId}
              />
            </div>

            <button className="tm-btn" onClick={submit} disabled={!subjectId}>
              {editId ? "Update Topic" : "Add Topic"}
            </button>
          </div>

          <div className="tm-list">
            {topics.map(t => (
              <div key={t.id} className="tm-item">
                <span className="tm-item-name">{t.name}</span>
                <div className="tm-actions">
                  <button onClick={() => { setEditId(t.id); setName(t.name); }}>
                    Edit
                  </button>
                  <button className="tm-delete" onClick={() => remove(t.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default TopicManager;