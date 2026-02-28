import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../Api/axios";
import { useTranslation } from "react-i18next";

const UserNavbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  const name = localStorage.getItem("name") || t("common.user");
  const firstLetter = name.charAt(0).toUpperCase();
  const stdYear = localStorage.getItem("stdYear");
  const division = localStorage.getItem("division");
  const roll = localStorage.getItem("rollNumber");

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  useEffect(() => {
    const html = document.documentElement;
    dark ? html.classList.add("dark") : html.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const timer = setTimeout(() => {
      api.get(`/api/user/exams/search?query=${query}`)
        .then(res => setResults(res.data))
        .catch(() => setResults([]));
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const logout = () => { localStorage.clear(); navigate("/"); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Playfair+Display:wght@700;900&display=swap');
        .ep-nav {
          position: sticky; top: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 24px; height: 64px;
          background: ${scrolled ? 'rgba(8,14,26,0.97)' : 'rgba(8,14,26,0.92)'};
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: all 0.3s; font-family: 'DM Sans', sans-serif;
          box-shadow: ${scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : 'none'};
        }
        .ep-logo {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 900; cursor: pointer;
          color: #e8edf5; text-decoration: none;
          letter-spacing: -0.02em;
        }
        .ep-logo span { color: #00e5c0; }
        .ep-search-wrap { position: relative; width: 260px; }
        .ep-search {
          width: 100%; padding: 8px 14px 8px 36px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; color: #e8edf5;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          outline: none; transition: all 0.2s;
        }
        .ep-search:focus { border-color: rgba(0,229,192,0.4); background: rgba(0,229,192,0.04); }
        .ep-search::placeholder { color: #7a8ba8; }
        .ep-search-icon {
          position: absolute; left: 11px; top: 50%; transform: translateY(-50%);
          color: #7a8ba8; font-size: 14px; pointer-events: none;
        }
        .ep-search-results {
          position: absolute; top: calc(100% + 8px); left: 0; right: 0;
          background: #0d1526; border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; overflow: hidden;
          box-shadow: 0 16px 40px rgba(0,0,0,0.6); z-index: 200;
        }
        .ep-result-item {
          padding: 10px 16px; cursor: pointer; font-size: 13px; color: #e8edf5;
          transition: background 0.15s; display: flex; align-items: center; gap: 8px;
        }
        .ep-result-item:hover { background: rgba(0,229,192,0.07); }
        .ep-result-badge {
          font-size: 10px; color: #00e5c0; background: rgba(0,229,192,0.1);
          border: 1px solid rgba(0,229,192,0.2); border-radius: 4px; padding: 1px 6px; margin-left: auto;
        }
        .ep-right { display: flex; align-items: center; gap: 10px; }
        .ep-lang-select {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #e8edf5; border-radius: 8px;
          padding: 6px 10px; font-size: 12px;
          font-family: 'DM Sans', sans-serif; cursor: pointer; outline: none;
        }
        .ep-theme-btn {
          width: 34px; height: 34px; border-radius: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          color: #e8edf5; cursor: pointer; font-size: 15px;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.2s;
        }
        .ep-theme-btn:hover { background: rgba(0,229,192,0.1); border-color: rgba(0,229,192,0.3); }
        .ep-user-info {
          display: flex; align-items: center; gap: 8px;
          padding: 5px 12px; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07); border-radius: 10px;
          font-size: 12px; color: #7a8ba8;
        }
        .ep-user-info strong { color: #e8edf5; font-weight: 500; }
        .ep-divider { color: rgba(255,255,255,0.15); }
        .ep-avatar {
          width: 36px; height: 36px; border-radius: 10px;
          background: linear-gradient(135deg, #00e5c0, #00b89a);
          color: #000; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 15px; cursor: pointer;
          transition: all 0.2s; position: relative;
          box-shadow: 0 0 0 0 rgba(0,229,192,0.3);
        }
        .ep-avatar:hover { transform: scale(1.05); box-shadow: 0 0 0 3px rgba(0,229,192,0.2); }
        .ep-dropdown {
          position: absolute; right: 0; top: calc(100% + 10px);
          background: #0d1526; border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; overflow: hidden; min-width: 180px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.6);
        }
        .ep-dropdown-header {
          padding: 14px 16px; border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .ep-dropdown-name { font-weight: 600; font-size: 14px; color: #e8edf5; }
        .ep-dropdown-meta { font-size: 11px; color: #7a8ba8; margin-top: 2px; }
        .ep-dropdown-item {
          width: 100%; padding: 10px 16px; text-align: left;
          background: none; border: none; color: #e8edf5;
          font-family: 'DM Sans', sans-serif; font-size: 13px;
          cursor: pointer; display: flex; align-items: center; gap: 8px;
          transition: background 0.15s;
        }
        .ep-dropdown-item:hover { background: rgba(255,255,255,0.05); }
        .ep-dropdown-item.danger { color: #ff4f7b; }
        .ep-dropdown-item.danger:hover { background: rgba(255,79,123,0.08); }
      `}</style>

      <nav className="ep-nav">
        {/* Logo */}
        <div className="ep-logo" onClick={() => navigate("/")}>
          Exam<span>Prep</span>
        </div>

        {/* Search */}
        <div className="ep-search-wrap">
          <span className="ep-search-icon">🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t("navbar.searchPlaceholder") || "Search exams..."}
            className="ep-search"
          />
          {results.length > 0 && (
            <div className="ep-search-results">
              {results.map(exam => (
                <div key={exam.id} className="ep-result-item"
                  onClick={() => { navigate(`/exam/${exam.id}`); setQuery(""); setResults([]); }}>
                  <span>{exam.name}</span>
                  <span className="ep-result-badge">{exam.subjectCount} {t("exam.subjects")}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="ep-right">
          <select className="ep-lang-select" value={i18n.language}
            onChange={e => changeLanguage(e.target.value)}>
            <option value="en">🌐 EN</option>
            <option value="hi">हि</option>
            <option value="mr">म</option>
          </select>

          <button className="ep-theme-btn" onClick={() => setDark(!dark)}
            title={t("navbar.toggleTheme")}>
            {dark ? "🌙" : "☀️"}
          </button>

          <div className="ep-user-info">
            <strong>{name}</strong>
            <span className="ep-divider">|</span>
            <span>{stdYear}</span>
            <span className="ep-divider">|</span>
            <span>{division}</span>
            <span className="ep-divider">|</span>
            <span>Roll {roll}</span>
          </div>

          <div style={{ position: "relative" }}>
            <div className="ep-avatar" onClick={() => setOpen(!open)}>
              {firstLetter}
            </div>
            {open && (
              <div className="ep-dropdown">
                <div className="ep-dropdown-header">
                  <div className="ep-dropdown-name">{name}</div>
                  <div className="ep-dropdown-meta">{stdYear} · {division} · Roll {roll}</div>
                </div>
                <button className="ep-dropdown-item" onClick={() => navigate("/progress")}>
                  📊 {t("sidebar.progress") || "Progress"}
                </button>
                <button className="ep-dropdown-item" onClick={() => navigate("/history")}>
                  🕒 {t("sidebar.history") || "History"}
                </button>
                <button className="ep-dropdown-item danger" onClick={logout}>
                  🚪 {t("navbar.logout")}
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default UserNavbar;
