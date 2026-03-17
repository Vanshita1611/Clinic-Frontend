import api from "../utils/axios";

export const bookAppointment = (data) => {
  return api.post("/appointments", data);
};

export const getMyAppointments = () => {
  return api.get("/appointments/my");
};