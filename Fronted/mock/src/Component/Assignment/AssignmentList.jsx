import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserLayout from "../User/UserLayout";
import AssignmentUploadBar from "./AssignmentUploadBar";

/* ===============================
   STATUS BADGE (DARK)
   =============================== */
const statusStyle = (status) => {
  switch (status) {
    case "COMPLETED":
      return "bg-green-500/10 text-green-400 border border-green-500/20";
    case "NEEDS_CORRECTION":
      return "bg-red-500/10 text-red-400 border border-red-500/20";
    case "SUBMITTED":
      return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";
    default:
      return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
  }
};

const AssignmentList = () => {
  const standardId = localStorage.getItem("standardId");
  const studentId = localStorage.getItem("userId");

  const [assignments, setAssignments] = useState({});
  const [loading, setLoading] = useState(true);

  /* ===============================
     LOAD ASSIGNMENTS FOR MY STANDARD
     =============================== */
  useEffect(() => {
    if (!standardId || !studentId) return;

    api
      .get(`/user/assignments?standardId=${standardId}&studentId=${studentId}`)
      .then(res => {
        const grouped = {};

        res.data.forEach(a => {
          const subjectId = a.subjectId;

          if (!grouped[subjectId]) {
            grouped[subjectId] = {
              subjectName: a.subjectName,
              list: []
            };
          }

          grouped[subjectId].list.push(a);
        });

        setAssignments(grouped);
      })
      .catch(err => {
        console.error("Assignment fetch error:", err);
        setAssignments({});
      })
      .finally(() => setLoading(false));
  }, [standardId, studentId]);

  return (
    <UserLayout>
      <div className="max-w-6xl mx-auto px-4 py-8 text-slate-200">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white">
            📘 My Assignments
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Track, submit, and review your assignments
          </p>
        </div>

        {/* STATES */}
        {loading && (
          <p className="text-slate-400 animate-pulse">
            Loading assignments...
          </p>
        )}

        {!loading && Object.keys(assignments).length === 0 && (
          <p className="text-slate-400">
            No assignments available for your standard
          </p>
        )}

        {/* SUBJECT GROUPS */}
        {Object.entries(assignments).map(([subjectId, data]) => (
          <div key={subjectId} className="mb-10">

            {/* SUBJECT HEADER */}
            <h3 className="text-xl font-semibold text-white mb-4 border-b border-white/10 pb-2">
              {data.subjectName}
            </h3>

            <div className="space-y-4">
              {data.list.map(a => {
                const status = a.submissionStatus || "NOT_SUBMITTED";

                return (
                  <div
                    key={a.id}
                    className="bg-[#0d1526] border border-white/10 rounded-2xl p-5 shadow-lg hover:border-white/20 transition"
                  >
                    <div className="flex flex-col md:flex-row md:justify-between gap-6">

                      {/* LEFT */}
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-white">
                          {a.title}
                        </h4>

                        <span
                          className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(status)}`}
                        >
                          {status.replace("_", " ")}
                        </span>

                        {a.teacherComment && (
                          <div className="mt-4 bg-white/5 border border-white/10 rounded-xl p-4">
                            <p className="font-semibold text-slate-200 text-sm">
                              🧑‍🏫 Teacher Feedback
                            </p>
                            <p className="text-slate-400 text-sm mt-1">
                              {a.teacherComment}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* RIGHT */}
                      <div className="flex flex-col items-start md:items-end gap-3">
                        {a.fileUrl && (
                          <a
                            href={`http://localhost:8089${a.fileUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sky-400 text-sm font-semibold hover:underline"
                          >
                            📎 View Assignment
                          </a>
                        )}

                        {/* UPLOAD BAR (UNCHANGED) */}
                        {status !== "COMPLETED" && (
                          <AssignmentUploadBar assignmentId={a.id} />
                        )}
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </UserLayout>
  );
};

export default AssignmentList;