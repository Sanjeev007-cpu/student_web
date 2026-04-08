import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Read() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/read")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2>All Students</h2>

      {students.map((s, index) => (
        <div key={index} className="student-card">
          <p>
            <b>ID:</b> {s.studentId}
          </p>
          <p>
            <b>Name:</b> {s.name}
          </p>
          <p>
            <b>Email:</b> {s.email}
          </p>
          <p>
            <b>Course:</b> {s.course}
          </p>
          <p>
            <b>Phone:</b> {s.phone}
          </p>
          <p>
            <b>Address:</b> {s.address}
          </p>
          <p>
            <b>DOB:</b> {s.dob}
          </p>
        </div>
      ))}

      <button onClick={() => navigate("/dashboard")}>Back</button>
    </div>
  );
}

export default Read;
