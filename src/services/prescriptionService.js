import api from "../utils/axios";

export const getMyPrescriptions = () => {
  return api.get("/prescriptions/my");
};