import React, { useEffect, useState } from "react";
import { apiFetch, endpoints } from "../api";
import { logout } from "../utils/auth";
import WorkoutForm from "../components/WorkoutForm";
import WorkoutList from "../components/WorkoutList";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [workouts, setWorkouts] = useState([]);
  const navigate = useNavigate();

  const fetchWorkouts = async () => {
  try {
    const data = await apiFetch(endpoints.getMyWorkouts);
    console.log("Fetched workouts:", data); // ✅ debug log

    if (Array.isArray(data)) {
      setWorkouts(data);
    } else if (Array.isArray(data.workouts)) {
      setWorkouts(data.workouts);
    } else {
      setWorkouts([]);
    }
  } catch (err) {
    console.error("Error fetching workouts:", err);
    setWorkouts([]);
  }
};

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h2>My Workouts</h2>
      <button onClick={handleLogout}>Logout</button>
      <WorkoutForm onSuccess={fetchWorkouts} />
      <WorkoutList workouts={workouts} onChange={fetchWorkouts} />
    </div>
  );
}
