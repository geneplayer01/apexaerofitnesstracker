const API_BASE = "https://fitnessapp-api-ln8u.onrender.com";

// Centralized endpoints
export const endpoints = {
  login: "/users/login",
  register: "/users/register",
  addWorkout: "/workouts/addWorkout",
  getMyWorkouts: "/workouts/getMyWorkouts",
  updateWorkout: "/workouts/updateWorkout",
  deleteWorkout: "/workouts/deleteWorkout",
  completeWorkoutStatus: "/workouts/completeWorkoutStatus",
};

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `Error ${res.status}`);
  }

  return res.json();
};
