import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Student Registration</h2>

      <input placeholder="Name" />
      <input placeholder="Student ID" />
      <input placeholder="Department" />

      <button onClick={() => navigate("/")}>Register</button>
    </div>
  );
}

export default Register;
