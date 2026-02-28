// src/User/Component/ExamStandardCard.jsx
import { ClipboardList } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ExamStandardCard = ({ exam }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/real-exam/${exam.id}`)}
      className="
        bg-white border rounded-xl p-6
        shadow hover:shadow-lg cursor-pointer
        transition
      "
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-green-100 rounded-lg">
          <ClipboardList className="text-green-600" />
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            {exam.name}
          </h3>

          <p className="text-sm text-gray-500">
            View Real Exam
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExamStandardCard;