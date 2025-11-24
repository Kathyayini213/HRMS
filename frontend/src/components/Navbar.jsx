import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ padding: "10px", background: "#333", color: "white", display: "flex", justifyContent: "space-between" }}>
      
      <h2>HRMS Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>

        <Link to="/employees" style={{ color: "white", textDecoration: "none" }}>
          Employees
        </Link>

        <Link to="/teams" style={{ color: "white", textDecoration: "none" }}>
          Teams
        </Link>
      </div>
    </div>
  );
}