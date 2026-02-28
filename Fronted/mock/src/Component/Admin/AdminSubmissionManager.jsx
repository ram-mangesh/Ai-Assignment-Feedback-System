import { useEffect, useState } from "react";
import api from "../Api/axios";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');

.asm-root { font-family:'DM Sans',sans-serif; color:#e8edf5; }
.asm-card {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.08);
  border-radius:20px;
  padding:32px;
  max-width:1100px;
  margin:0 auto;
}

/* HEADER */
.asm-header { margin-bottom:28px; }
.asm-title {
  font-family:'Playfair Display', serif;
  font-size:26px;
  font-weight:900;
}
.asm-title em { color:#00e5c0; font-style:italic; }
.asm-subtitle { color:#7a8ba8; font-size:14px; margin-top:4px; }

/* FILTERS */
.asm-filters {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
  margin-bottom:24px;
}
.asm-select {
  padding:11px 14px;
  border-radius:10px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  color:#e8edf5;
}
.asm-select:focus {
  border-color:rgba(0,229,192,.4);
  background:rgba(0,229,192,.03);
  box-shadow:0 0 0 3px rgba(0,229,192,.08);
}
.asm-select option { background:#0d1526; }
.asm-select:disabled { opacity:.35; cursor:not-allowed; }

/* EMPTY */
.asm-empty {
  text-align:center;
  padding:48px 24px;
  background:rgba(255,255,255,.02);
  border:1px dashed rgba(255,255,255,.08);
  border-radius:16px;
  color:#7a8ba8;
}
.asm-empty-icon { font-size:36px; margin-bottom:12px; }

/* LIST */
.asm-list { display:flex; flex-direction:column; gap:12px; }
.asm-item {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.07);
  border-radius:16px;
  padding:20px;
}
.asm-item-top {
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  margin-bottom:14px;
}
.asm-student-info { display:flex; gap:12px; }
.asm-avatar {
  width:38px; height:38px;
  border-radius:10px;
  background:linear-gradient(135deg, rgba(0,229,192,.2), rgba(0,184,154,.1));
  border:1px solid rgba(0,229,192,.2);
  display:flex; align-items:center; justify-content:center;
  color:#00e5c0; font-weight:700;
}
.asm-student { font-weight:600; }
.asm-assignment-title { font-size:13px; color:#7a8ba8; }

/* BADGES */
.asm-badge {
  padding:4px 12px;
  border-radius:6px;
  font-size:11px;
  font-weight:700;
  text-transform:uppercase;
}
.asm-badge-completed {
  background:rgba(0,229,192,.1);
  color:#00e5c0;
  border:1px solid rgba(0,229,192,.25);
}
.asm-badge-needs {
  background:rgba(255,79,123,.1);
  color:#ff4f7b;
  border:1px solid rgba(255,79,123,.25);
}
.asm-badge-pending {
  background:rgba(245,166,35,.1);
  color:#f5a623;
  border:1px solid rgba(245,166,35,.25);
}

/* FOOTER */
.asm-item-footer {
  display:flex;
  align-items:center;
  gap:12px;
  margin-top:14px;
}
.asm-file-link {
  color:#60a5fa;
  font-size:13px;
  padding:6px 12px;
  background:rgba(96,165,250,.08);
  border:1px solid rgba(96,165,250,.2);
  border-radius:8px;
  text-decoration:none;
}
.asm-review-btn {
  margin-left:auto;
  padding:8px 18px;
  border-radius:9px;
  background:rgba(0,229,192,.1);
  border:1px solid rgba(0,229,192,.25);
  color:#00e5c0;
  font-weight:600;
  cursor:pointer;
}

/* MODAL */
.asm-overlay {
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.7);
  backdrop-filter:blur(6px);
  display:flex;
  align-items:center;
  justify-content:center;
  z-index:999;
}
.asm-modal {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.1);
  border-radius:20px;
  padding:32px;
  width:100%;
  max-width:460px;
}
.asm-modal-title {
  font-family:'Playfair Display', serif;
  font-size:22px;
  font-weight:900;
  margin-bottom:20px;
}
.asm-modal-title em { color:#00e5c0; }
.asm-modal-field { margin-bottom:14px; }
.asm-modal-label {
  font-size:11px;
  font-weight:700;
  color:#7a8ba8;
  text-transform:uppercase;
}
.asm-modal-select,
.asm-modal-textarea {
  width:100%;
  padding:11px 14px;
  border-radius:10px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.08);
  color:#e8edf5;
}
.asm-modal-textarea { min-height:100px; resize:vertical; }
.asm-modal-actions {
  display:flex;
  gap:10px;
  margin-top:20px;
}
.asm-modal-cancel {
  flex:1;
  padding:12px;
  background:transparent;
  border:1px solid rgba(255,255,255,.12);
  color:#e8edf5;
}
.asm-modal-save {
  flex:2;
  padding:12px;
  background:#00e5c0;
  color:#000;
  font-weight:700;
}
`;

const AdminSubmissionManager = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [standardId, setStandardId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [reviewId, setReviewId] = useState(null);
  const [status, setStatus] = useState("COMPLETED");
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.get("/admin/standards").then(r => setStandards(r.data));
  }, []);

  const loadSubjects = async (sid) => {
    setStandardId(sid);
    setSubjectId("");
    setSubmissions([]);
    if (!sid) return;
    const res = await api.get(`/admin/subjects?standardId=${sid}`);
    setSubjects(res.data);
  };

  const loadSubmissions = async (subId) => {
    setSubjectId(subId);
    if (!standardId || !subId) return;
    const res = await api.get(
      `/admin/submissions/filter?standardId=${standardId}&subjectId=${subId}`
    );
    setSubmissions(res.data);
  };

  const submitReview = async () => {
    await api.put(`/admin/submissions/${reviewId}/review`, null, {
      params: { status, comment },
    });
    alert("✅ Review saved");
    setReviewId(null);
    setComment("");
    loadSubmissions(subjectId);
  };

  const badgeClass = (s) =>
    s === "COMPLETED"
      ? "asm-badge asm-badge-completed"
      : s === "NEEDS_CORRECTION"
      ? "asm-badge asm-badge-needs"
      : "asm-badge asm-badge-pending";

  return (
    <>
      <style>{STYLES}</style>

      <div className="asm-root">
        <div className="asm-card">
          <div className="asm-header">
            <h2 className="asm-title">Submission <em>Review</em></h2>
            <p className="asm-subtitle">
              Review and grade student assignment submissions.
            </p>
          </div>

          <div className="asm-filters">
            <select className="asm-select" onChange={e => loadSubjects(e.target.value)}>
              <option value="">Select Standard</option>
              {standards.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>

            <select
              className="asm-select"
              disabled={!standardId}
              onChange={e => loadSubmissions(e.target.value)}
            >
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          {submissions.length === 0 ? (
            <div className="asm-empty">
              <div className="asm-empty-icon">📋</div>
              {subjectId
                ? "No submissions found for this selection."
                : "Select a standard and subject to view submissions."}
            </div>
          ) : (
            <div className="asm-list">
              {submissions.map(sub => (
                <div key={sub.id} className="asm-item">
                  <div className="asm-item-top">
                    <div className="asm-student-info">
                      <div className="asm-avatar">
                        {sub.studentName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="asm-student">👤 {sub.studentName}</div>
                        <div className="asm-assignment-title">📘 {sub.assignmentTitle}</div>
                      </div>
                    </div>
                    <span className={badgeClass(sub.status)}>
                      {sub.status.replace("_", " ")}
                    </span>
                  </div>

                  {sub.teacherComment && (
                    <div className="asm-feedback">
                      🧑‍🏫 {sub.teacherComment}
                    </div>
                  )}

                  <div className="asm-item-footer">
                    <a
                      href={`http://localhost:8089${sub.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="asm-file-link"
                    >
                      📎 View Submission
                    </a>

                    <button
                      className="asm-review-btn"
                      onClick={() => {
                        setReviewId(sub.id);
                        setStatus(sub.status);
                        setComment(sub.teacherComment || "");
                      }}
                    >
                      Review / Update →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* REVIEW MODAL */}
      {reviewId && (
        <div
          className="asm-overlay"
          onClick={(e) => e.target === e.currentTarget && setReviewId(null)}
        >
          <div className="asm-modal">
            <h3 className="asm-modal-title">
              Review <em>Assignment</em>
            </h3>

            <div className="asm-modal-field">
              <label className="asm-modal-label">Status</label>
              <select
                className="asm-modal-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="COMPLETED">✅ Completed</option>
                <option value="NEEDS_CORRECTION">❌ Needs Correction</option>
              </select>
            </div>

            <div className="asm-modal-field">
              <label className="asm-modal-label">Feedback</label>
              <textarea
                className="asm-modal-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your feedback or correction notes..."
              />
            </div>

            <div className="asm-modal-actions">
              <button
                className="asm-modal-cancel"
                onClick={() => setReviewId(null)}
              >
                Cancel
              </button>
              <button
                className="asm-modal-save"
                onClick={submitReview}
              >
                Save Review →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSubmissionManager;