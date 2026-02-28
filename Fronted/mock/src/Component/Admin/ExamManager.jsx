import { useEffect, useState } from "react";
import api from "../Api/axios";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');

.em-root { font-family: 'DM Sans', sans-serif; color:#e8edf5; }
.em-card {
  background:#0d1526; border:1px solid rgba(255,255,255,.08);
  border-radius:20px; padding:32px; max-width:600px; margin:auto;
}
.em-title {
  font-family:'Playfair Display', serif;
  font-size:26px; font-weight:900;
}
.em-title em { color:#00e5c0; font-style:italic; }
.em-sub { color:#7a8ba8; font-size:14px; margin-bottom:24px; }

.em-input {
  width:100%; padding:12px 14px; border-radius:10px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.1);
  color:#fff; outline:none;
}
.em-btn {
  width:100%; padding:13px; border-radius:12px;
  background:#00e5c0; color:#000;
  font-weight:700; margin-top:12px;
}
.em-list { margin-top:24px; }
.em-item {
  display:flex; justify-content:space-between; align-items:center;
  padding:12px 0; border-bottom:1px solid rgba(255,255,255,.08);
}
.em-actions button { margin-left:12px; font-size:13px; }
`;

const ExamManager = () => {
  const [exams, setExams] = useState([]);
  const [name, setName] = useState("");
  const [editExam, setEditExam] = useState(null);

  const loadExams = async () => {
    const res = await api.get("/admin/standards");
    setExams(res.data);
  };

  useEffect(() => { loadExams(); }, []);

  const submit = async () => {
    if (!name.trim()) return alert("STD name required");
    const payload = { name: name.trim() };

    if (editExam) {
      await api.put(`/admin/standards/${editExam.id}`, payload);
      alert("✅ STD updated");
    } else {
      await api.post("/admin/standards", payload);
      alert("✅ STD added");
    }

    setName(""); setEditExam(null); loadExams();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this STD?")) return;
    await api.delete(`/admin/standards/${id}`);
    loadExams();
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="em-root">
        <div className="em-card">
          <h2 className="em-title">STD <em>Manager</em></h2>
          <p className="em-sub">Create and manage standards</p>

          <input
            className="em-input"
            placeholder="STD name (eg. SSC CGL)"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <button className="em-btn" onClick={submit}>
            {editExam ? "Update STD" : "Add STD"}
          </button>

          <div className="em-list">
            {exams.map(e => (
              <div key={e.id} className="em-item">
                <span>{e.name}</span>
                <div className="em-actions">
                  <button onClick={() => { setEditExam(e); setName(e.name); }}>Edit</button>
                  <button onClick={() => remove(e.id)} style={{ color:"#ff4f7b" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default ExamManager;