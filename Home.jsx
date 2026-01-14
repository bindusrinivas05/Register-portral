import { events } from "../data/events";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Upcoming Events</h2>

      {events.map((event) => (
        <div className="card" key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.date}</p>
          <p>{event.venue}</p>
          <button onClick={() => navigate(`/event/${event.id}`)}>
            View Details
          </button>
        </div>
      ))}

      <button onClick={() => navigate("/myevents")}>My Events</button>
    </div>
  );
}

export default Home;
