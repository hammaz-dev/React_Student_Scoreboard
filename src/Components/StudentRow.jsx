import { useState } from "react";

export default function StudentRow({ student, index, updateScore }) {
  const [value, setValue] = useState(student.score);

  const status = student.score >= 40 ? "PASS" : "FAIL";

  return (
    <tr>
      <td>{student.name}</td>
      <td className="score">{student.score}</td>
      <td>
        <span className={status === "PASS" ? "pass" : "fail"}>
          {status}
        </span>
      </td>
      <td>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={() => updateScore(index, Number(value))}>
          SAVE
        </button>
      </td>
    </tr>
  );
}