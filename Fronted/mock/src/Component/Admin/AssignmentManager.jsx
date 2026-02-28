import { useEffect, useState } from "react";
import api from "../Api/axios";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');
.am-root { font-family: 'DM Sans', sans-serif; color: #e8edf5; }
.am-card {
  background: #0d1526; border: 1px solid rgba(255,255,255,0.07);
  border-radius: 20px; padding: 32px; max-width: 700px; margin: 0 auto;
}
.am-header { margin-bottom: 28px; }
.am-title {
  font-family: 'Playfair Display', serif;
  font-size: 26px; font-weight: 900; color: #e8edf5; letter-spacing: -0.02em;
}
.am-title em { color: #00e5c0; font-style: italic; }
.am-subtitle { color: #7a8ba8; font-size: 14px; margin-top: 4px; }

.am-form { display: flex; flex-direction: column; gap: 14px; }
.am-field { display: flex; flex-direction: column; gap: 6px; }
.am-label { font-size: 11px; font-weight: 700; color: #7a8ba8; letter-spacing: 0.08em; text-transform: uppercase; }
.am-select, .am-input, .am-file {
  padding: 11px 14px; border-radius: 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  color: #e8edf5; font-family: 'DM Sans', sans-serif; font-size: 14px;
  outline: none; transition: all 0.2s; width: 100%;
}
.am-select:focus, .am-input:focus {
  border-color: rgba(0,229,192,0.4); background: rgba(0,229,192,0.03);
  box-shadow: 0 0 0 3px rgba(0,229,192,0.08);
}
.am-select option { background: #0d1526; }
.am-input::placeholder { color: #4a5568; }
.am-select:disabled, .am-input:disabled, .am-file:disabled { opacity: 0.35; cursor: not-allowed; }
.am-file { cursor: pointer; }
.am-file::-webkit-file-upload-button {
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.3);
  color: #00e5c0; border-radius: 6px; padding: 4px 12px; font-size: 12px;
  cursor: pointer; font-family: 'DM Sans', sans-serif; margin-right: 10px;
}
.am-actions { display: flex; gap: 12px; margin-top: 8px; }
.am-btn {
  flex: 1; padding: 13px; border-radius: 11px;
  font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: all 0.25s; letter-spacing: 0.01em; border: none;
}
.am-btn-create {
  background: #00e5c0; color: #000;
}
.am-btn-create:hover:not(:disabled) { background: #00ccaa; transform: translateY(-1px); box-shadow: 0 10px 28px rgba(0,229,192,0.2); }
.am-btn-publish {
  background: linear-gradient(135deg, #f5a623, #e09320);
  color: #000;
}
.am-btn-publish:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 10px 28px rgba(245,166,35,0.25); }
.am-btn:disabled { opacity: 0.3; cursor: not-allowed; transform: none !important; box-shadow: none !important; }

.am-success-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(0,229,192,0.1); border: 1px solid rgba(0,229,192,0.25);
  color: #00e5c0; border-radius: 8px; padding: 10px 16px;
  font-size: 13px; font-weight: 600; margin-top: 14px;
}
.am-step-indicator {
  display: flex; align-items: center; gap: 8px; margin-bottom: 24px;
}
.am-step { display: flex; align-items: center; gap: 8px; }
.am-step-num {
  width: 28px; height: 28px; border-radius: 50%; font-size: 12px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.3s;
}
.am-step-num.done { background: #00e5c0; color: #000; }
.am-step-num.active { background: rgba(0,229,192,0.15); border: 2px solid #00e5c0; color: #00e5c0; }
.am-step-num.todo { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #7a8ba8; }
.am-step-label { font-size: 12px; color: #7a8ba8; }
.am-step-label.active { color: #e8edf5; font-weight: 600; }
.am-step-arrow { color: rgba(255,255,255,0.2); font-size: 12px; }
`;

const AssignmentManager = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [standardId, setStandardId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [file, setFile] = useState(null);
  const [createdAssignmentId, setCreatedAssignmentId] = useState(null);
  const isCreated = !!createdAssignmentId;

  useEffect(() => {
    api.get("/admin/standards").then(res => setStandards(res.data)).catch(() => setStandards([]));
  }, []);

  const loadSubjects = async (stdId) => {
    if (isCreated) return;
    setStandardId(stdId); setSubjectId(""); setSubjects([]);
    if (!stdId) return;
    const res = await api.get(`/admin/subjects?standardId=${stdId}`);
    setSubjects(res.data);
  };

  const createAssignment = async () => {
    if (isCreated) return;
    if (!title || !standardId || !subjectId || !dueDate) { alert("Fill all required fields"); return; }
    try {
      const fd = new FormData();
      fd.append("title", title); fd.append("standardId", standardId);
      fd.append("subjectId", subjectId); fd.append("dueDate", dueDate);
      if (file) fd.append("file", file);
      const res = await api.post("/admin/assignments", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setCreatedAssignmentId(res.data.id);
      alert("✅ Assignment Created");
    } catch (err) { console.error(err); alert("❌ Failed to create assignment"); }
  };

  const publishAssignment = async () => {
    if (!createdAssignmentId) return;
    try {
      await api.put(`/admin/assignments/${createdAssignmentId}/publish`);
      alert("🚀 Assignment Published");
      setStandardId(""); setSubjectId(""); setSubjects([]);
      setTitle(""); setDueDate(""); setFile(null); setCreatedAssignmentId(null);
    } catch { alert("❌ Failed to publish assignment"); }
  };

  const step = isCreated ? 2 : 1;

  return (
    <>
      <style>{STYLES}</style>
      <div className="am-root">
        <div className="am-card">
          <div className="am-header">
            <h2 className="am-title">Assignment <em>Manager</em></h2>
            <p className="am-subtitle">Create and publish assignments for your students.</p>
          </div>

          {/* Step indicator */}
          <div className="am-step-indicator">
            <div className="am-step">
              <div className={`am-step-num ${step >= 1 ? (step > 1 ? "done" : "active") : "todo"}`}>
                {step > 1 ? "✓" : "1"}
              </div>
              <span className={`am-step-label ${step === 1 ? "active" : ""}`}>Create</span>
            </div>
            <span className="am-step-arrow">→</span>
            <div className="am-step">
              <div className={`am-step-num ${step >= 2 ? "active" : "todo"}`}>2</div>
              <span className={`am-step-label ${step === 2 ? "active" : ""}`}>Publish</span>
            </div>
          </div>

          <div className="am-form">
            <div className="am-field">
              <label className="am-label">Standard</label>
              <select className="am-select" value={standardId} onChange={e => loadSubjects(e.target.value)} disabled={isCreated}>
                <option value="">Select Standard</option>
                {standards.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

            <div className="am-field">
              <label className="am-label">Subject</label>
              <select className="am-select" value={subjectId} onChange={e => setSubjectId(e.target.value)} disabled={!standardId || isCreated}>
                <option value="">Select Subject</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

            <div className="am-field">
              <label className="am-label">Assignment Title</label>
              <input className="am-input" value={title} onChange={e => setTitle(e.target.value)}
                disabled={isCreated} placeholder="Assignment title or instructions" />
            </div>

            <div className="am-field">
              <label className="am-label">Due Date</label>
              <input className="am-input" type="datetime-local" value={dueDate}
                onChange={e => setDueDate(e.target.value)} disabled={isCreated} />
            </div>

            <div className="am-field">
              <label className="am-label">Attachment (optional)</label>
              <input className="am-file" type="file" accept="image/*,.pdf,.doc,.docx"
                onChange={e => setFile(e.target.files[0])} disabled={isCreated} />
            </div>

            {isCreated && (
              <div className="am-success-badge">
                ✅ Assignment created — ready to publish
              </div>
            )}

            <div className="am-actions">
              <button className="am-btn am-btn-create" onClick={createAssignment} disabled={isCreated}>
                {isCreated ? "✓ Created" : "Create Assignment"}
              </button>
              <button className="am-btn am-btn-publish" onClick={publishAssignment} disabled={!isCreated}>
                🚀 Publish
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AssignmentManager;
