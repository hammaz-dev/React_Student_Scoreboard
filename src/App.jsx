import { useState } from "react";
import Header from "./Components/Header";
import StudentTable from "./Components/StudentTable";
import AddStudentForm from "./Components/AddStudentForm";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([
    { name: "Sneha", score: 78 },
    { name: "Ananya", score: 45 },
    { name: "Hammaz", score: 90 },
    { name: "Anurag", score: 68 }
  ]);

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }]);
  };

  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = newScore;
    setStudents(updated);
  };

  const total = students.length;
  const passed = students.filter(s => s.score >= 40).length;
  const avg =
    students.reduce((acc, s) => acc + s.score, 0) / students.length;

  return (
    <div className="app">
      <Header />

      <AddStudentForm addStudent={addStudent} />

      <div className="stats">
        <div>Total <span>{total}</span></div>
        <div>Passed <span>{passed}</span></div>
        <div>Avg Score <span>{Math.round(avg)}</span></div>
      </div>

      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}