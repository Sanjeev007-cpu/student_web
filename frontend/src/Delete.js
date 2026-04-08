import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Delete() {
  const [studentId, setStudentId] = useState("");
  const [student, setStudent] = useState(null);
  const navigate = useNavigate();

  // 🔍 Search
  const handleSearch = () => {
    axios
      .get(`http://localhost:5000/read/${studentId}`)
      .then((res) => setStudent(res.data))
      .catch(() => alert("Student not found"));
  };

  // ❌ Delete
  const handleDelete = () => {
    axios.delete(`http://localhost:5000/delete/${studentId}`).then(() => {
      alert("Deleted Successfully");
      setStudent(null);
    });
  };

  return (
    <div className="container">
      <h2>Delete Student</h2>

      <input
        placeholder="Enter Student ID"
        onChange={(e) => setStudentId(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {student && (
        <>
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <p>Course: {student.course}</p>
          <p>Phone: {student.phone}</p>
          <p>Address: {student.address}</p>
          <p>DOB: {student.dob}</p>

          <button onClick={handleDelete}>Delete</button>
        </>
      )}

      <button onClick={() => navigate("/dashboard")}>Back</button>
    </div>
  );
}

export default Delete;
