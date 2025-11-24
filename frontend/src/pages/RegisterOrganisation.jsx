import React, { useState } from "react";
import { registerOrganisation } from "../services/auth";

export default function RegisterOrganisation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await registerOrganisation(name, email, password);
      alert("Organisation registered");
    } catch (err) {
      alert("Failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Register Organisation</h2>

      <input
        placeholder="Organisation Name"
        onChange={(e) => setName(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br/><br/>

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      /><br/><br/>

      <button onClick={register}>Register</button>
    </div>
  );
}