import { useParams, useNavigate } from "react-router-dom";
import { events } from "../data/events";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id == id);

  const registerEvent = () => {
    localStorage.setItem("event", JSON.stringify(event));
    navigate("/checkout");
  };

  return (
    <div>
      <h2>{event.title}</h2>
      <p>Date: {event.date}</p>
      <p>Venue: {event.venue}</p>
      <button onClick={registerEvent}>
        Register for Event
      </button>
    </div>
  );
}

export default EventDetails;
