import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

  const handleSubmit = () => {
    console.log(data); // 👈 DEBUG

    axios
      .post("http://localhost:5000/create", data)
      .then((res) => {
        console.log(res.data);
        alert("Student Created Successfully");
      })
      .catch((err) => {
        console.error(err);
        alert("Error while creating");
      });
  };

  return (
    <div className="container">
      <h2>Create Student</h2>

      <input
        placeholder="Student ID"
        onChange={(e) => setData({ ...data, studentId: e.target.value })}
      />

      <input
        placeholder="Full Name"
        onChange={(e) => setData({ ...data, name: e.target.value })}
      />

      <input
        placeholder="Email Address"
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        placeholder="Course"
        onChange={(e) => setData({ ...data, course: e.target.value })}
      />

      <input
        placeholder="Phone Number"
        onChange={(e) => setData({ ...data, phone: e.target.value })}
      />

      <input
        placeholder="Address"
        onChange={(e) => setData({ ...data, address: e.target.value })}
      />

      <input
        type="date"
        onChange={(e) => setData({ ...data, dob: e.target.value })}
      />

      <button onClick={handleSubmit}>Create</button>
      <button onClick={() => navigate("/dashboard")}>Back</button>
    </div>
  );
}

export default Create;
