import { useEffect, useState } from "react";
import api from "../../Api/axios";
import UserLayout from "../UserLayout";
import SubjectCard from "../Component/SubjectCard";

const SubjectPage = () => {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const standardId = localStorage.getItem("standardId");

    api
      .get(`/user/subjects?standardId=${standardId}`)
      .then(res => setSubjects(res.data));
  }, []);

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-6">
        Subjects
      </h2>

      {subjects.length === 0 && (
        <p className="text-gray-500">
          No subjects available for your standard
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {subjects.map(s => (
          <SubjectCard key={s.id} subject={s} />
        ))}
      </div>
    </UserLayout>
  );
};

export default SubjectPage;