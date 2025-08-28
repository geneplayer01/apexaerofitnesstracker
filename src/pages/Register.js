import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, endpoints } from "../api";

export default function Register() {
  const [form, setForm] = useState({ firstName:"", lastName:"", email:"", password:"", mobileNo:"" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await apiFetch(endpoints.register, {
        method: "POST",
        body: JSON.stringify(form),
      });
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Register</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input name="firstName" placeholder="First Name" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="mobileNo" placeholder="Mobile No" onChange={handleChange} />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
