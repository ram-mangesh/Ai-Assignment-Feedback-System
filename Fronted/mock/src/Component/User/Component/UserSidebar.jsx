import { NavLink } from "react-router-dom";
import {
  BookOpen,
  BarChart3,
  History,
  Users,
  Trophy,
  ClipboardList,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const base =
  "group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all";

const UserSidebar = () => {
  const { t } = useTranslation();

  return (
    <aside
      className="
        hidden md:flex flex-col w-72
        h-[calc(100vh-64px)]
        bg-[rgba(8,14,26,0.92)]
        backdrop-blur-xl
        border-r border-white/10
        px-5 py-6
        text-gray-200
      "
    >
      {/* LOGO */}
      <div className="mb-8">
        <h2 className="text-xl font-extrabold tracking-tight">
          Exam<span className="text-[#00e5c0]">Prep</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          AI Powered Dashboard
        </p>
      </div>

      {/* SECTION */}
      <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-3">
        {t("sidebar.dashboard")}
      </h3>

      <nav className="flex flex-col gap-1">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <BookOpen size={18} />
          {t("sidebar.allExams")}
        </NavLink>

        <NavLink
          to="/real-exams"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <ClipboardList size={18} />
          {t("sidebar.realExams")}
        </NavLink>

        <NavLink
          to="/progress"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <BarChart3 size={18} />
          {t("sidebar.progress")}
        </NavLink>

        <NavLink
          to="/history"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <History size={18} />
          {t("sidebar.history")}
        </NavLink>

        <NavLink
          to="/real-exam-ranking"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <Trophy size={18} />
          {t("sidebar.Ranking")}
        </NavLink>

        <NavLink
          to="/group-exams"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          <Users size={18} />
          {t("sidebar.groupExams")}
        </NavLink>

        <NavLink
          to="/assignments"
          className={({ isActive }) =>
            `${base} ${
              isActive
                ? "bg-[#00e5c0]/15 text-[#00e5c0]"
                : "hover:bg-white/5 text-gray-300"
            }`
          }
        >
          📘 Assignments
        </NavLink>
      </nav>

      {/* DIVIDER */}
      <div className="my-6 border-t border-white/10" />

      {/* PROGRESS CARD */}
   
    </aside>
  );
};

export default UserSidebar;