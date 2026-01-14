import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Campus Events Login</h2>

      <input placeholder="Student ID" />
      <input type="password" placeholder="Password" />

      <button onClick={() => navigate("/home")}>Login</button>

      <div className="link" onClick={() => navigate("/register")}>
        New student? Register
      </div>
    </div>
  );
}

export default Login;
