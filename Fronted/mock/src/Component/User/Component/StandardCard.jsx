import { ArrowRight, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StandardCard = ({ standard, isRealExam = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (isRealExam) {
      // ✅ REAL EXAM FLOW
      navigate(`/real-exam/${standard.id}`);
    } else {
      // ✅ NORMAL FLOW
      navigate(`/standard/${standard.id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-xl p-5 cursor-pointer
        transition-all duration-200
        hover:shadow-md dark:hover:shadow-lg
        hover:-translate-y-1
        group
      "
    >
      {/* Icon + Title */}
      <div className="flex items-start gap-3">
        <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
          <BookOpen
            className="text-blue-600 dark:text-blue-400"
            size={20}
          />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {standard.name}
          </h3>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isRealExam ? "Start Real Exam" : "View Subjects"}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end mt-5">
        <ArrowRight
          size={16}
          className="
            text-gray-400 dark:text-gray-500
            group-hover:text-blue-600 dark:group-hover:text-blue-400
            transition
          "
        />
      </div>
    </div>
  );
};

export default StandardCard;