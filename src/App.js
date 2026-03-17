import { BrowserRouter, Routes, Route } from "react-router-dom";

import Users from "./pages/Users";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PatientDashboard from "./pages/PatientDashboard";
import BookAppointment from "./pages/BookAppointment";
import MyPrescriptions from "./pages/MyPrescriptions";
import MyReports from "./pages/MyReports";
import MyAppointments from "./pages/MyAppointments";
import DoctorDashboard from "./pages/DoctorDashboard";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";
import ReceptionistTVDisplay from "./pages/ReceptionistTVDisplay";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/my-prescriptions" element={<MyPrescriptions />} />
        <Route path="/my-reports" element={<MyReports />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/receptionist-dashboard" element={<ReceptionistDashboard />} />
        <Route path="/receptionist-tv" element={<ReceptionistTVDisplay />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;