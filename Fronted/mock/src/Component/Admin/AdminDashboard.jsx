import React, { useState } from "react";

import ExamManager from "./ExamManager";
import SubjectManager from "./SubjectManager";
import TopicManager from "./TopicManager";
import QuestionManager from "./QuestionManager";
import AssignmentManager from "./AssignmentManager";
import AdminSubmissionManager from "./AdminSubmissionManager";
import AdminNavbar from "./AdminNavbar";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("exam");

  /* ===============================
     TAB STYLE (DARK)
     =============================== */
  const getTabStyle = (tab) => {
    const base =
      "px-5 py-2.5 rounded-xl font-semibold text-sm transition border";

    const active =
      "bg-[#00e5c0] text-black border-[#00e5c0] shadow";

    const inactive =
      "bg-[#0d1526] text-slate-300 border-white/10 hover:bg-white/5 hover:text-white";

    return `${base} ${activeTab === tab ? active : inactive}`;
  };

  /* ===============================
     TITLE
     =============================== */
  const getTitle = () => {
    switch (activeTab) {
      case "exam":
        return "Standard Manager";
      case "subject":
        return "Subject Manager";
      case "topic":
        return "Topic Manager";
      case "question":
        return "Question Manager";
      case "assignment":
        return "Assignment Manager";
      case "submission":
        return "Submission Review";
      default:
        return "Admin Dashboard";
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-200">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* HEADER */}
        <div className="mb-8 border-b border-white/10 pb-4">
          <h1 className="text-3xl font-bold text-white">
            Admin Dashboard
          </h1>
          <p className="text-slate-400 mt-1">
            Manage your application content
          </p>
        </div>

        {/* TABS */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button onClick={() => setActiveTab("exam")} className={getTabStyle("exam")}>
            Standard
          </button>
          <button onClick={() => setActiveTab("subject")} className={getTabStyle("subject")}>
            Subjects
          </button>
          <button onClick={() => setActiveTab("topic")} className={getTabStyle("topic")}>
            Topics
          </button>
          <button onClick={() => setActiveTab("question")} className={getTabStyle("question")}>
            Questions
          </button>
          <button onClick={() => setActiveTab("assignment")} className={getTabStyle("assignment")}>
            Assignments
          </button>
          <button onClick={() => setActiveTab("submission")} className={getTabStyle("submission")}>
            Submissions
          </button>
        </div>

        {/* CONTENT CARD */}
        <div className="bg-[#0d1526] rounded-2xl border border-white/10 shadow-xl min-h-[500px]">

          <div className="px-6 py-4 border-b border-white/10 bg-[#0b1020] rounded-t-2xl">
            <h2 className="text-lg font-semibold text-white">
              {getTitle()}
            </h2>
          </div>

          <div className="p-6">
            {activeTab === "exam" && <ExamManager />}
            {activeTab === "subject" && <SubjectManager />}
            {activeTab === "topic" && <TopicManager />}
            {activeTab === "question" && <QuestionManager />}
            {activeTab === "assignment" && <AssignmentManager />}
            {activeTab === "submission" && <AdminSubmissionManager />}
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;