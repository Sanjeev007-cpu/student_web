import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="container"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <h2>Dashboard</h2>

      <button onClick={() => navigate("/create")}>Create</button>
      <button onClick={() => navigate("/read")}>Read</button>
      <button onClick={() => navigate("/update")}>Update</button>
      <button onClick={() => navigate("/delete")}>Delete</button>

      <button onClick={() => navigate("/")}>Logout</button>
    </motion.div>
  );
}

export default Dashboard;
