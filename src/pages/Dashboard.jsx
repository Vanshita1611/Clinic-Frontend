import React, { useEffect, useState } from "react";
import { getClinic } from "../services/clinicService";
import AdminNavbar from "./AdminNavbar";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";

function Dashboard() {
  const [clinic, setClinic] = useState({});

  useEffect(() => {
    loadClinic();
  }, []);

  const loadClinic = async () => {
    const res = await getClinic();
    setClinic(res.data);
  };
  const role = localStorage.getItem("role");

if (role !== "admin") {
  return <h2>Access Denied</h2>;
}

  return (
    <div className="ui-page">
      <AdminNavbar clinicName={clinic?.name || "My Clinic"} />

      <Page title="My Clinic">
        <Card paddedLg style={{ maxWidth: 720 }}>
          <h3 style={{ margin: 0 }}>{clinic.name}</h3>
          <p style={{ marginTop: 10 }}><strong>Clinic code:</strong> {clinic.code}</p>
          <p className="ui-help">
            Share this code with patients, doctors, and receptionists so they can register and join your clinic.
          </p>

          <div className="ui-row" style={{ justifyContent: "flex-start", marginTop: 10 }}>
            <p style={{ margin: 0 }}><strong>Users:</strong> {clinic.userCount}</p>
            <p style={{ margin: 0 }}><strong>Appointments:</strong> {clinic.appointmentCount}</p>
          </div>
        </Card>
      </Page>
    </div>
  );
}

export default Dashboard;