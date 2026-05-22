function Stats({ students }) {

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (s) => s.status === "Active"
  ).length;

  const totalFees = students
    .filter((s) => s.status === "Active")
    .reduce(
      (acc, curr) => acc + Number(curr.fees),
      0
    );

  return (
    <div className="row mb-4">

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Total Students</h5>
          <h3>{totalStudents}</h3>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Active Students</h5>
          <h3>{activeStudents}</h3>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card p-3">
          <h5>Total Fees</h5>
          <h3>₹{totalFees}</h3>
        </div>
      </div>

    </div>
  );
}

export default Stats;