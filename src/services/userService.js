import api from "../utils/axios";

export const getUsers = () => {
  return api.get("/admin/users");
};

export const createUser = (data) => {
  return api.post("/admin/users", data);
};