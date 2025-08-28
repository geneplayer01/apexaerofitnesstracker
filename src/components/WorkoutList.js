import React from "react";
import { apiFetch, endpoints } from "../api";

export default function WorkoutList({ workouts, onChange }) {
  const handleDelete = async (id) => {
    await apiFetch(`${endpoints.deleteWorkout}?id=${id}`, { method: "DELETE" });
    onChange();
  };

  const handleComplete = async (id) => {
    await apiFetch(`${endpoints.completeWorkoutStatus}?id=${id}`, { method: "PATCH" });
    onChange();
  };

  // ✅ safeguard: only render if workouts is an array
  if (!Array.isArray(workouts) || workouts.length === 0) {
    return <p>No workouts found.</p>;
  }

  return (
    <ul>
      {workouts.map((w) => (
        <li key={w._id}>
          {w.name} - {w.duration} -{" "}
          {new Date(w.dateAdded).toLocaleDateString()} - {w.status}
          <button onClick={() => handleComplete(w._id)}>Complete</button>
          <button onClick={() => handleDelete(w._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
