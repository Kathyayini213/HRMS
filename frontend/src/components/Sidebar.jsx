import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{ width: "200px", background: "#eee", padding: "20px" }}>
      <Link to="/dashboard">Dashboard</Link><br/><br/>
      <Link to="/employees">Employees</Link><br/><br/>
      <Link to="/teams">Teams</Link><br/><br/>
    </div>
  );
}