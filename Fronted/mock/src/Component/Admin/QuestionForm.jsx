import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const emptyForm = {
  question: "",
  options: ["", "", "", ""],
  correct: 0
};

const QuestionForm = ({ topicId, editQuestion, setEditQuestion, refresh }) => {
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (editQuestion) {
      setForm({
        question: editQuestion.question,
        options: editQuestion.options,
        correct: editQuestion.correct
      });
    } else {
      setForm(emptyForm);
    }
    setImage(null);
  }, [editQuestion]);

  const handleOptionChange = (i, value) => {
    const ops = [...form.options];
    ops[i] = value;
    setForm({ ...form, options: ops });
  };

  const submit = async () => {
    if (!topicId) return alert("Select topic first");
    if (!form.question.trim()) return alert("Enter question");

    try {
      const fd = new FormData();
      fd.append("question", form.question);
      fd.append("correct", form.correct);
      fd.append("topicId", topicId);

      form.options.forEach(opt => fd.append("options", opt));

      if (image) {
        fd.append("image", image);
      }

      if (editQuestion) {
        await api.put(`/admin/questions/${editQuestion.id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Question updated");
      } else {
        await api.post("/admin/questions", fd, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        alert("✅ Question added");
      }

      setForm(emptyForm);
      setImage(null);
      setEditQuestion(null);
      refresh();

    } catch (err) {
      console.error(err);
      alert("❌ Failed to save question");
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded shadow mb-6">
      <h3 className="font-bold mb-3">
        {editQuestion ? "Edit Question" : "Add Question"}
      </h3>

      {/* QUESTION TEXT */}
      <input
        value={form.question}
        onChange={e => setForm({ ...form, question: e.target.value })}
        placeholder="Question text"
        className="border p-2 w-full mb-2 rounded"
      />

      {/* IMAGE UPLOAD */}
      <input
        type="file"
        accept="image/*"
        onChange={e => setImage(e.target.files[0])}
        className="border p-2 w-full mb-3 rounded"
      />

      {/* OPTIONS */}
      {form.options.map((opt, i) => (
        <input
          key={i}
          value={opt}
          onChange={e => handleOptionChange(i, e.target.value)}
          placeholder={`Option ${i + 1}`}
          className="border p-2 w-full mb-2 rounded"
        />
      ))}

      {/* CORRECT OPTION */}
      <select
        value={form.correct}
        onChange={e => setForm({ ...form, correct: Number(e.target.value) })}
        className="border p-2 w-full mb-4 rounded"
      >
        {[0, 1, 2, 3].map(i => (
          <option key={i} value={i}>
            Correct Option {i + 1}
          </option>
        ))}
      </select>

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        {editQuestion ? "Update Question" : "Add Question"}
      </button>
    </div>
  );
};

export default QuestionForm;