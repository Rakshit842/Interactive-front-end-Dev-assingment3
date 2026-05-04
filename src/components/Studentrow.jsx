import { useState } from "react";

function StudentRow({ index, student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);

  const isPass = student.score >= 40;

  const handleUpdate = () => {
    if (inputScore === "" || isNaN(inputScore)) return;
    onUpdateScore(student.id, inputScore);
  };

  return (
    <tr className="student-row">
      <td className="td-index">{index}</td>
      <td className="td-name">{student.name}</td>
      <td className="td-score">{student.score}</td>
      <td className="td-update">
        <div className="update-group">
          <input
            type="number"
            className="score-input"
            value={inputScore}
            min="0"
            max="100"
            onChange={(e) => setInputScore(e.target.value)}
          />
          <button className="btn-update" onClick={handleUpdate}>
            Save
          </button>
        </div>
      </td>
      <td className="td-status">
        <span className={`badge ${isPass ? "badge-pass" : "badge-fail"}`}>
          {isPass ? "✓ Pass" : "✗ Fail"}
        </span>
      </td>
    </tr>
  );
}

export default StudentRow;