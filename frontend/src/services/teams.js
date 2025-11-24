import api from "./api";

export const createTeam = async (team) => {
  const res = await api.post("/teams", team);
  return res.data;
};

export const getTeams = async () => {
  const res = await api.get("/teams");
  return res.data;
};