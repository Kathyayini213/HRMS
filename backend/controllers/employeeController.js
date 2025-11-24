const { Employee } = require("../models");

module.exports = {

  // CREATE employee
  addEmployee: async (req, res) => {
    try {
      const { name, email, phone, designation } = req.body;

      const employee = await Employee.create({
        organisation_id: req.user.organisationId,
        name,
        email,
        phone,
        designation
      });

      return res.json({ message: "Employee added", employee });

    } catch (err) {
      console.error("ADD EMPLOYEE ERROR:", err);
      res.status(500).json({ error: "Failed to add employee" });
    }
  },

  // GET employees
  listEmployees: async (req, res) => {
    try {
      const employees = await Employee.findAll({
        where: { organisation_id: req.user.organisationId }
      });

      return res.json(employees);

    } catch (err) {
      console.error("LIST EMPLOYEES ERROR:", err);
      res.status(500).json({ error: "Failed to fetch employees" });
    }
  },

  // UPDATE
  updateEmployee: async (req, res) => {
    try {
      const id = req.params.id;

      await Employee.update(req.body, { where: { id } });

      res.json({ message: "Employee updated" });

    } catch (err) {
      console.error("UPDATE EMPLOYEE ERROR:", err);
      res.status(500).json({ error: "Failed to update" });
    }
  },

  // DELETE
  deleteEmployee: async (req, res) => {
    try {
      const id = req.params.id;

      await Employee.destroy({ where: { id } });

      res.json({ message: "Employee deleted" });

    } catch (err) {
      console.error("DELETE EMPLOYEE ERROR:", err);
      res.status(500).json({ error: "Failed to delete" });
    }
  }

};