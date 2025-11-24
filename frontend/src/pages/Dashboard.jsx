import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <h2 style={{ margin: "30px" }}>Welcome to Dashboard</h2>
      </div>
    </div>
  );
}