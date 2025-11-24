const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  addEmployee,
  listEmployees,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

router.get("/", auth, listEmployees);
router.post("/", auth, addEmployee);
router.put("/:id", auth, updateEmployee);
router.delete("/:id", auth, deleteEmployee);

module.exports = router;