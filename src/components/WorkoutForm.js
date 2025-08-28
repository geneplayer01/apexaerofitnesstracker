import React, { useState } from "react";
import { apiFetch, endpoints } from "../api";

export default function WorkoutForm({ onSuccess }) {
  const [form, setForm] = useState({ name: "", duration: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch(endpoints.addWorkout, {
        method: "POST",
        body: JSON.stringify(form),
      });

      console.log("Workout added:", res); // ✅ debug log

      setForm({ name: "", duration: "" });
      onSuccess(); // refresh workout list
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        name="name"
        placeholder="Workout Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="duration"
        placeholder="Duration"
        value={form.duration}
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Workout"}
      </button>
    </form>
  );
}
