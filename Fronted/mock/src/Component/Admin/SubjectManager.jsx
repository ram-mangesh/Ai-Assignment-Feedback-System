import { useEffect, useState } from "react";
import api from "../Api/axios";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;900&display=swap');

.sm-root { font-family:'DM Sans',sans-serif; color:#e8edf5; }
.sm-card {
  background:#0d1526;
  border:1px solid rgba(255,255,255,.08);
  border-radius:20px;
  padding:32px;
  max-width:650px;
  margin:auto;
}
.sm-title {
  font-family:'Playfair Display',serif;
  font-size:26px;
  font-weight:900;
}
.sm-title em { color:#00e5c0; font-style:italic; }
.sm-sub { color:#7a8ba8; font-size:14px; margin-bottom:24px; }

.sm-input, .sm-select {
  width:100%;
  padding:12px 14px;
  border-radius:10px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.1);
  color:#e8edf5;
  outline:none;
}
.sm-btn {
  width:100%;
  padding:13px;
  border-radius:12px;
  background:#00e5c0;
  color:#000;
  font-weight:700;
  margin-top:12px;
}
.sm-list { margin-top:24px; }
.sm-item {
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:12px 0;
  border-bottom:1px solid rgba(255,255,255,.08);
}
.sm-actions button { margin-left:12px; font-size:13px; }
`;

const SubjectManager = () => {
  const [standards, setStandards] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [standardId, setStandardId] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/admin/standards").then(r => setStandards(r.data));
  }, []);

  const loadSubjects = async (id) => {
    setStandardId(id);
    const res = await api.get(`/admin/subjects?standardId=${id}`);
    setSubjects(res.data);
  };

  const submit = async () => {
    if (!standardId || !name.trim()) return alert("Fill all fields");

    editId
      ? await api.put(`/admin/subjects/${editId}`, { name, standardId })
      : await api.post("/admin/subjects", { name, standardId });

    alert("✅ Saved");
    setName(""); setEditId(null);
    loadSubjects(standardId);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete subject?")) return;
    await api.delete(`/admin/subjects/${id}`);
    loadSubjects(standardId);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="sm-root">
        <div className="sm-card">
          <h2 className="sm-title">Subject <em>Manager</em></h2>
          <p className="sm-sub">Manage subjects under standards</p>

          <select className="sm-select" onChange={e => loadSubjects(e.target.value)}>
            <option value="">Select STD</option>
            {standards.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <input
            className="sm-input"
            placeholder="Subject name"
            value={name}
            onChange={e => setName(e.target.value)}
            disabled={!standardId}
          />

          <button className="sm-btn" onClick={submit} disabled={!standardId}>
            {editId ? "Update Subject" : "Add Subject"}
          </button>

          <div className="sm-list">
            {subjects.map(s => (
              <div key={s.id} className="sm-item">
                <span>{s.name}</span>
                <div className="sm-actions">
                  <button onClick={() => { setEditId(s.id); setName(s.name); }}>Edit</button>
                  <button onClick={() => remove(s.id)} style={{ color:"#ff4f7b" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};

export default SubjectManager;