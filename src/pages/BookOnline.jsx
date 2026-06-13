import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./BookOnline.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";

const SERVICES = [
  "Regular Haircut",
  "Royal Shave",
  "Haircut + Royal Shave",
  "Haircut + Beard Trim",
  "Beard Trim Machine",
  "Beard + Facial",
  "Haircut and Facial",
  "Men's Facial",
];

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM",
];

function BookOnline() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [service, setService] = useState(SERVICES[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/signin");
    }
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ service, date, time, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setMessage("Booking confirmed!");
      setNotes("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="book-page">
      <div className="book-form-card">
        <div className="book-form-header">
          <h2>Book an Appointment</h2>
          <button className="btn-snug" onClick={() => navigate("/")}>← Home</button>
        </div>
        <form onSubmit={handleSubmit}>
          {message && <p className="book-success">{message}</p>}
          {error && <p className="book-error">{error}</p>}

          <label>Service</label>
          <select value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <label>Date</label>
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Time</label>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {TIME_SLOTS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <label>Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Any special requests..."
          />

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Booking..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookOnline;
