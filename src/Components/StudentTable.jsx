import StudentRow from "./StudentRow";

export default function StudentTable({ students, updateScore }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Score</th>
          <th>Status</th>
          <th>Update</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s, i) => (
          <StudentRow
            key={i}
            index={i}
            student={s}
            updateScore={updateScore}
          />
        ))}
      </tbody>
    </table>
  );
}