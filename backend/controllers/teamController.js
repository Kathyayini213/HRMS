const { Team } = require("../models");

module.exports = {
  // CREATE TEAM
  createTeam: async (req, res) => {
    try {
      const { name, description } = req.body;

      const team = await Team.create({
        organisation_id: req.user.organisationId,   // IMPORTANT
        name,
        description
      });

      return res.json({ message: "Team created", team });
    } catch (err) {
      console.error("TEAM CREATE ERROR:", err);
      res.status(500).json({ error: "Failed to add team" });
    }
  },

  // GET TEAMS
  getTeams: async (req, res) => {
    try {
      const teams = await Team.findAll({
        where: { organisation_id: req.user.organisationId }  // IMPORTANT
      });

      return res.json(teams);
    } catch (err) {
      console.error("TEAM LIST ERROR:", err);
      res.status(500).json({ error: "Failed to fetch teams" });
    }
  },

  // UPDATE TEAM
  updateTeam: async (req, res) => {
    try {
      const id = req.params.id;

      await Team.update(req.body, { where: { id } });

      res.json({ message: "Team updated" });
    } catch (err) {
      console.error("TEAM UPDATE ERROR:", err);
      res.status(500).json({ error: "Failed to update team" });
    }
  },

  // DELETE TEAM
  deleteTeam: async (req, res) => {
    try {
      const id = req.params.id;

      await Team.destroy({ where: { id } });

      res.json({ message: "Team deleted" });
    } catch (err) {
      console.error("TEAM DELETE ERROR:", err);
      res.status(500).json({ error: "Failed to delete team" });
    }
  }
};