import { NavLink } from "react-router-dom";
import { useState } from "react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');
.as-sidebar {
  width: 230px; flex-shrink: 0;
  background: #060c18;
  border-right: 1px solid rgba(255,255,255,0.05);
  min-height: calc(100vh - 64px);
  display: flex; flex-direction: column;
  padding: 20px 10px;
  font-family: 'DM Sans', sans-serif;
  position: sticky; top: 64px;
}
.as-section { margin-bottom: 24px; }
.as-section-label {
  font-size: 10px; font-weight: 700; color: #2d3748;
  letter-spacing: 0.14em; text-transform: uppercase;
  padding: 0 12px; margin-bottom: 4px;
}
.as-item {
  display: flex; align-items: center; gap: 10px;
  padding: 9px 12px; border-radius: 10px;
  color: #4a5568; font-size: 13px; font-weight: 500;
  text-decoration: none; transition: all 0.18s; margin-bottom: 1px;
}
.as-item:hover { background: rgba(255,255,255,0.04); color: #a0aec0; }
.as-item.active {
  background: rgba(0,229,192,0.09);
  color: #00e5c0;
  border: 1px solid rgba(0,229,192,0.16);
}
.as-item-icon { font-size: 15px; flex-shrink: 0; width: 20px; text-align: center; }
.as-item-label { flex: 1; }
.as-item-count {
  font-size: 10px; background: rgba(255,255,255,0.06);
  color: #4a5568; border-radius: 4px; padding: 1px 6px;
}
.as-item.active .as-item-count {
  background: rgba(0,229,192,0.12); color: #00e5c0;
}
.as-footer {
  margin-top: auto; padding: 14px 12px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 12px;
}
.as-footer-title { font-size: 11px; color: #2d3748; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 8px; }
.as-version { font-size: 12px; color: #2d3748; }
.as-version strong { color: #4a5568; }

/* Mobile */
.as-mobile-btn {
  display: none; position: fixed; bottom: 20px; right: 20px; z-index: 200;
  width: 48px; height: 48px; border-radius: 14px;
  background: #00e5c0; color: #000; border: none;
  font-size: 18px; cursor: pointer;
  box-shadow: 0 8px 24px rgba(0,229,192,0.35); transition: all 0.2s;
}
.as-mobile-btn:hover { transform: scale(1.05); }
@media (max-width: 900px) {
  .as-sidebar { position: fixed; left: 0; top: 64px; z-index: 90; transform: translateX(-100%); transition: transform 0.3s ease; }
  .as-sidebar.open { transform: translateX(0); box-shadow: 4px 0 40px rgba(0,0,0,0.5); }
  .as-mobile-btn { display: flex; align-items: center; justify-content: center; }
}
`;

const NAV = [
  {
    section: "Overview",
    items: [
      { to: "/admin/dashboard", icon: "📊", label: "Dashboard" },
    ]
  },
  {
    section: "Content",
    items: [
      { to: "/admin/standards", icon: "🎓", label: "Standards" },
      { to: "/admin/subjects", icon: "📚", label: "Subjects" },
      { to: "/admin/topics", icon: "🎯", label: "Topics" },
      { to: "/admin/questions", icon: "❓", label: "Questions" },
    ]
  },
  {
    section: "Assignments",
    items: [
      { to: "/admin/assignments", icon: "📋", label: "Create Assignment" },
      { to: "/admin/submissions", icon: "📨", label: "Submissions" },
    ]
  },
  {
    section: "Users",
    items: [
      { to: "/admin/users", icon: "👥", label: "Users" },
      { to: "/admin/group-exams", icon: "🏆", label: "Group Exams" },
    ]
  },
];

const AdminSidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{STYLES}</style>
      <aside className={`as-sidebar ${open ? "open" : ""}`}>
        {NAV.map(section => (
          <div key={section.section} className="as-section">
            <div className="as-section-label">{section.section}</div>
            {section.items.map(item => (
              <NavLink key={item.to} to={item.to}
                className={({ isActive }) => `as-item${isActive ? " active" : ""}`}
                onClick={() => setOpen(false)}>
                <span className="as-item-icon">{item.icon}</span>
                <span className="as-item-label">{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}

        <div className="as-footer">
          <div className="as-footer-title">ExamPrep Admin</div>
          <div className="as-version">Version <strong>2.0</strong></div>
        </div>
      </aside>

      <button className="as-mobile-btn" onClick={() => setOpen(o => !o)}>
        {open ? "✕" : "☰"}
      </button>
    </>
  );
};

export default AdminSidebar;
