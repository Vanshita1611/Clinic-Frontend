import api from "../utils/axios";

export const getClinic = () => {
  return api.get("/admin/clinic");
};  