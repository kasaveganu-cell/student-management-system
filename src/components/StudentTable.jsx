function StudentTable({
  students,
  deleteStudent,
  setEditStudent,
}) {
  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Fees</th>
          <th>Status</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr
            key={student.id}
            className={
              student.status === "Inactive"
                ? "table-danger"
                : ""
            }
          >
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.course}</td>
            <td>{student.fees}</td>
            <td>{student.status}</td>
            <td>{student.joiningDate}</td>

            <td>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() =>
                  setEditStudent(student)
                }
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() =>
                  deleteStudent(student.id)
                }
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;