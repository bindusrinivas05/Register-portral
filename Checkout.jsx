import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Confirm Details</h2>

      <input placeholder="Phone Number" />
      <input placeholder="Email" />

      <button onClick={() => navigate("/success")}>
        Confirm Registration
      </button>
    </div>
  );
}

export default Checkout;
