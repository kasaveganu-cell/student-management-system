import { useEffect, useState } from "react";

function StudentForm({
  addStudent,
  editStudent,
  updateStudent,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "React",
    fees: "",
    status: "Active",
    joiningDate: "",
  });

  useEffect(() => {
    if (editStudent) {
      setFormData(editStudent);
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editStudent) {
      updateStudent(formData);
    } else {
      addStudent(formData);
    }

    setFormData({
      name: "",
      email: "",
      course: "React",
      fees: "",
      status: "Active",
      joiningDate: "",
    });
  };

  return (
    <form
      className="card p-3 mb-4"
      onSubmit={handleSubmit}
    >
      <div className="row g-3">

        <div className="col-md-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-4">
          <select
            name="course"
            className="form-select"
            value={formData.course}
            onChange={handleChange}
          >
            <option>HTML</option>
            <option>CSS</option>
            <option>JS</option>
            <option>React</option>
          </select>
        </div>

        <div className="col-md-4">
          <input
            type="number"
            name="fees"
            placeholder="Fees"
            className="form-control"
            value={formData.fees}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-4">
          <select
            name="status"
            className="form-select"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="col-md-4">
          <input
            type="date"
            name="joiningDate"
            className="form-control"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-12">
          <button className="btn btn-primary">
            {editStudent ? "Update" : "Add"} Student
          </button>
        </div>
      </div>
    </form>
  );
}

export default StudentForm;