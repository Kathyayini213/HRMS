const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  createTeam,
  getTeams,
  updateTeam,
  deleteTeam
} = require("../controllers/teamController");

// GET all teams
router.get("/", auth, getTeams);

// CREATE
router.post("/", auth, createTeam);

// UPDATE
router.put("/:id", auth, updateTeam);

// DELETE
router.delete("/:id", auth, deleteTeam);

module.exports = router;