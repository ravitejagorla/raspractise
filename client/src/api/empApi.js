import { api } from './api'

export const getEmployees = () => api.get("emp/");
export const getEmployee = (id) => api.get(`emp/${id}`);
export const createEmployee = (data) => api.post("emp/", data);
export const updateEmployee = (id, data) => api.patch(`emp/${id}`, data);
export const deleteEmployee = (id) => api.delete(`emp/${id}`);