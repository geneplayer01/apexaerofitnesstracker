import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, endpoints } from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await apiFetch(endpoints.login, {
        method: "POST",
        body: JSON.stringify(form),
      });

      console.log("Login response:", res); // ✅ debug

     if (res.access) {
  localStorage.setItem("token", res.access); // ✅ store the access token
  navigate("/dashboard");
} else {
  setError(res.message || "Login failed");
}
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}
