import api from "./api";

export const getUsers = (role) =>
  api.get("/users", { params: role ? { role } : {} });

export const assignUserWarehouse = (userId, warehouseId) =>
  api.patch(`/users/${userId}/warehouse`, { warehouseId });