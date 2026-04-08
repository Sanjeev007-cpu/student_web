import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Update() {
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

  // ✏️ Update
  const handleUpdate = () => {
    axios
      .put(`http://localhost:5000/update/${studentId}`, student)
      .then(() => alert("Updated Successfully"));
  };

  return (
    <div className="container">
      <h2>Update Student</h2>

      <input
        placeholder="Enter Student ID"
        onChange={(e) => setStudentId(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {student && (
        <>
          <input
            value={student.name}
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
          />

          <input
            value={student.email}
            onChange={(e) => setStudent({ ...student, email: e.target.value })}
          />

          <input
            value={student.course}
            onChange={(e) => setStudent({ ...student, course: e.target.value })}
          />

          <input
            value={student.phone}
            onChange={(e) => setStudent({ ...student, phone: e.target.value })}
          />

          <input
            value={student.address}
            onChange={(e) =>
              setStudent({ ...student, address: e.target.value })
            }
          />

          <input
            type="date"
            value={student.dob}
            onChange={(e) => setStudent({ ...student, dob: e.target.value })}
          />

          <button onClick={handleUpdate}>Update</button>
        </>
      )}

      <button onClick={() => navigate("/dashboard")}>Back</button>
    </div>
  );
}

export default Update;
