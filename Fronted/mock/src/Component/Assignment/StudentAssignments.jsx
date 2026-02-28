import { useEffect, useState } from "react";
import api from "../Api/axios";

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const standardId = localStorage.getItem("standardId");
  const studentId = localStorage.getItem("userId");

  if (!standardId || !studentId) {
    alert("Missing standardId or studentId");
    setLoading(false);
    return;
  }

  console.log("📡 Fetching assignments...", { standardId, studentId });

  api
    .get(`/user/assignments?standardId=${standardId}&studentId=${studentId}`)
    .then(res => {
      console.log("✅ Assignments received:", res.data);
      setAssignments(res.data);
    })
    .catch(err => {
      console.error("❌ Failed to load assignments:", err);
      alert("Failed to load assignments");
    })
    .finally(() => {
      console.log("🔁 Loading finished");
      setLoading(false);
    });
}, []);

  const daysLeft = (dueDate) => {
    const diff = new Date(dueDate) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-600">
        Loading assignments...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        📘 My Assignments
      </h1>

      {assignments.length === 0 && (
        <p className="text-center text-gray-500">
          No assignments available
        </p>
      )}

      <div className="grid gap-4">
        {assignments.map(a => {
          const remaining = daysLeft(a.dueDate);

          return (
            <div
              key={a.id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <div className="flex justify-between items-start">

                {/* LEFT */}
                <div>
                  <h2 className="font-semibold text-lg">
                    {a.title}
                  </h2>

                  <p className="text-sm text-gray-600">
                    Subject: <b>{a.subjectName}</b>
                  </p>

                  <p className="text-sm mt-1">
                    📅 Due Date:{" "}
                    <b>{new Date(a.dueDate).toLocaleString()}</b>
                  </p>

                  {!a.closed ? (
                    <p className="text-green-600 text-sm mt-1">
                      ⏳ {remaining} day(s) left
                    </p>
                  ) : (
                    <p className="text-red-600 text-sm mt-1">
                      ❌ Submission Closed
                    </p>
                  )}

                  {/* STATUS */}
                  {a.submissionStatus && (
                    <span
                      className={`inline-block mt-2 px-3 py-1 text-xs rounded font-semibold ${
                        a.submissionStatus === "COMPLETED"
                          ? "bg-green-100 text-green-700"
                          : a.submissionStatus === "NEEDS_CORRECTION"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.submissionStatus}
                    </span>
                  )}

                  {/* TEACHER COMMENT */}
                  {a.teacherComment && (
                    <div className="mt-3 bg-gray-50 border rounded p-3 text-sm">
                      <p className="font-semibold text-gray-700">
                        🧑‍🏫 Teacher Feedback
                      </p>
                      <p className="text-gray-600 mt-1">
                        {a.teacherComment}
                      </p>
                    </div>
                  )}
                </div>

                {/* RIGHT */}
                <div className="flex flex-col gap-2">
                  {a.fileUrl && (
                    <a
                      href={`http://localhost:8089${a.fileUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded text-sm bg-blue-600 text-white hover:bg-blue-700 text-center"
                    >
                      Download
                    </a>
                  )}

                  {!a.submissionStatus && !a.closed && (
                    <button
                      onClick={() => alert("Open upload modal here")}
                      className="px-4 py-2 rounded text-sm bg-green-600 text-white hover:bg-green-700"
                    >
                      Upload
                    </button>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssignments;