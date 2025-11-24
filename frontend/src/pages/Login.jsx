import React, { useState } from "react";
import { loginUser } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser(email, password);
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
      console.log("Login error:", err);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Login</h2>

      <input placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} /><br/><br/>

      <input placeholder="Password" type="password"
        onChange={(e) => setPassword(e.target.value)} /><br/><br/>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}