import api from "./api";

export const login = (username, password) => {
  return api.post("/auth/login", {
    username,
    password,
  });
};

export const register = (payload) => {
  return api.post("/auth/register", payload);
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("role");
};

const authService = {
  login,
  register,
  logout,
};

export default authService;