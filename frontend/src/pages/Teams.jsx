import React, { useEffect, useState } from "react";
import { getTeams, createTeam } from "../services/teams";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const loadTeams = async () => {
    try {
      const data = await getTeams();
      setTeams(data);
    } catch (err) {
      console.error("Error loading teams:", err);
    }
  };

  useEffect(() => {
    loadTeams();
  }, []);

  const handleAddTeam = async () => {
    try {
      await createTeam({ name, description });
      setName("");
      setDescription("");
      loadTeams();
    } catch (err) {
      console.error("Error creating team:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Teams</h2>

      <input
        placeholder="Team Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      /><br /><br />

      <button onClick={handleAddTeam}>Add Team</button>

      <h3 style={{ marginTop: "25px" }}>Teams List</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>{t.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}