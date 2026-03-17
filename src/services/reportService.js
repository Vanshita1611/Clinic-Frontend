import api from "../utils/axios";

export const getMyReports = () => {
  return api.get("/reports/my");
};