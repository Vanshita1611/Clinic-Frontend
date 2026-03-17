import api from "../utils/axios";

export const getDoctorQueue = () => {
  return api.get("/doctor/queue");
};