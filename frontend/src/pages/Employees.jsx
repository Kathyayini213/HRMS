import React, { useEffect, useState } from "react";
import API from "../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
  });

  const [editId, setEditId] = useState(null);

  // Load employees on page load
  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmployees(res.data);
    } catch (err) {
      console.log("Load Error ===>", err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (editId) {
        await API.put(`/employees/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Employee updated");
      } else {
        await API.post("/employees", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("Employee added");
      }

      setFormData({ name: "", email: "", phone: "", designation: "" });
      setEditId(null);
      loadEmployees();

    } catch (err) {
      console.log("Submit Error ===>", err);
    }
  };

  const handleEdit = (emp) => {
    setEditId(emp.id);
    setFormData({
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      designation: emp.designation,
    });
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Deleted");
      loadEmployees();
    } catch (err) {
      console.log("Delete Error ===>", err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employees</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} /><br /><br />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} /><br /><br />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} /><br /><br />
        <input name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} /><br /><br />

        <button type="submit">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <hr />

      <table border="1" width="100%" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.designation}</td>
                <td>
                  <button onClick={() => handleEdit(emp)}>Edit</button> &nbsp;
                  <button onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;
