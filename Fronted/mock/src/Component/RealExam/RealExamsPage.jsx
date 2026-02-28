import { useEffect, useState } from "react";
import api from "../Api/axios";
import UserLayout from "../User/UserLayout";
import StandardCard from "../User/Component/StandardCard";

const RealExamsPage = () => {
  const [standard, setStandard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const standardId = localStorage.getItem("standardId");

    if (!standardId || standardId === "null" || standardId === "undefined") {
      setLoading(false);
      return;
    }

    api
      .get(`/user/standard/${standardId}`)
      .then(res => setStandard(res.data))
      .catch(() => setStandard(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <UserLayout>
      <h2 className="text-xl font-bold mb-4">
        📘 Real Exams
      </h2>

      {loading && <p className="text-gray-500">Loading...</p>}

      {!loading && !standard && (
        <p className="text-red-500">Standard not found</p>
      )}

      {standard && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StandardCard
            key={standard.id}
            standard={standard}
            isRealExam
          />
        </div>
      )}
    </UserLayout>
  );
};

export default RealExamsPage;