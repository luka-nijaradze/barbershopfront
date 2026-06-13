import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Appointments.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

function Appointments() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/signin");
      return;
    }
    fetchBookings();
  }, [token]);

  async function fetchBookings() {
    try {
      const res = await fetch(`${API_BASE}/api/book`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch {
      // ignore
    }
  }

  async function cancelBooking(bookingId) {
    try {
      const res = await fetch(`${API_BASE}/api/book`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookingId }),
      });
      if (res.ok) {
        setMessage("Appointment cancelled");
        fetchBookings();
      }
    } catch {
      // ignore
    }
  }

  return (
    <div className="appointments-page">
      <div className="appointments-card">
        <div className="appointments-header">
          <h2>Your Appointments</h2>
          <button className="btn-snug" onClick={() => navigate("/")}>← Home</button>
        </div>

        {message && <p className="appointments-msg">{message}</p>}

        {bookings.length === 0 ? (
          <p className="appointments-empty">No appointments yet.</p>
        ) : (
          bookings.map((b) => (
            <div className="appointment-item" key={b._id}>
              <div className="appointment-info">
                <strong>{b.service}</strong>
                <p>{b.date} at {b.time}</p>
                {b.notes && <p className="appointment-notes">{b.notes}</p>}
              </div>
              <button className="btn-cancel-sm" onClick={() => cancelBooking(b._id)}>Cancel</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Appointments;
