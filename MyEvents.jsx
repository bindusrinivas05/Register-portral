import { useNavigate } from "react-router-dom";

function MyEvents() {
  const navigate = useNavigate();
  const event = JSON.parse(localStorage.getItem("event"));

  return (
    <div className="container">
      <h2>My Events</h2>

      {event ? (
        <div className="card">
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <button onClick={() => navigate("/checkout")}>
            Confirm
          </button>
        </div>
      ) : (
        <p>No events registered</p>
      )}
    </div>
  );
}

export default MyEvents;
