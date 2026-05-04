import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore }) {
  return (
    <section className="table-section">
      <h2 className="section-title">Students</h2>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Score</th>
              <th>Update Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <StudentRow
                key={student.id}
                index={index + 1}
                student={student}
                onUpdateScore={onUpdateScore}
              />
            ))}
          </tbody>
        </table>
      </div>
      <p className="table-count">{students.length} student(s) enrolled</p>
    </section>
  );
}

export default StudentTable;