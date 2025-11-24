import api from "./api";

export const getEmployees = () => api.get("/api/employees");
export const createEmployee = (data) => api.post("/api/employees", data);
export const updateEmployee = (id, data) => api.put(`/api/employees/${id}`, data);
export const deleteEmployee = (id) => api.delete(`/api/employees/${id}`);