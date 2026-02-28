const runFakeRubricAI = () => {
  console.log("🧠 DEMO RUBRIC AI STARTED");

  const rubrics = [
    { criteria: "Concept Understanding", maxScore: 40 },
    { criteria: "Explanation Clarity", maxScore: 30 },
    { criteria: "Examples / Application", maxScore: 20 },
    { criteria: "Structure & Language", maxScore: 10 },
  ];

  let totalScore = 0;

  const rubricScores = rubrics.map((r) => {
    const score = Math.floor(Math.random() * (r.maxScore + 1));
    totalScore += score;

    return {
      criteria: r.criteria,
      score,
      maxScore: r.maxScore,
      feedback:
        score > r.maxScore * 0.7
          ? "Good performance in this area"
          : "Needs improvement in this area",
    };
  });

  const status = totalScore >= 60 ? "CORRECT" : "INCORRECT";

  const result = {
    status,
    totalScore,
    rubricScores,
  };

  console.log("🤖 DEMO RUBRIC RESULT 👉", result);

  return result;
};