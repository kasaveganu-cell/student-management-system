import { useEffect, useState } from "react";
import API from "./services/api";

import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import FilterBar from "./components/FilterBar";
import Stats from "./components/Stats";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // GET DATA
  const fetchStudents = async () => {
    try {
      const res = await API.get("/");
      setStudents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ADD STUDENT
  const addStudent = async (student) => {
    const emailExists = students.find(
      (s) => s.email === student.email
    );

    if (emailExists) {
      alert("Email already exists");
      return;
    }

    if (student.fees <= 0) {
      alert("Fees must be greater than 0");
      return;
    }

    try {
      await API.post("/", student);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE
  const updateStudent = async (student) => {
    try {
      await API.put(`/${student.id}`, student);
      setEditStudent(null);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  // SEARCH + FILTER
  const filteredStudents = students.filter(
    (student) => {
      const matchesSearch =
        student.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        student.email
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCourse =
        courseFilter === "" ||
        student.course === courseFilter;

      const matchesStatus =
        statusFilter === "" ||
        student.status === statusFilter;

      return (
        matchesSearch &&
        matchesCourse &&
        matchesStatus
      );
    }
  );

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Student Management System
      </h2>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <Stats students={students} />

      <FilterBar
        search={search}
        setSearch={setSearch}
        courseFilter={courseFilter}
        setCourseFilter={setCourseFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

      <StudentTable
        students={filteredStudents}
        deleteStudent={deleteStudent}
        setEditStudent={setEditStudent}
      />

    </div>
  );
}

export default App;