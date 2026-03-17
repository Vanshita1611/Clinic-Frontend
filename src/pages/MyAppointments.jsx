import React, { useEffect, useState } from "react";
import { getMyAppointments } from "../services/appointmentService";
import PatientNavbar from "./PatientNavbar";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";
import Table from "../components/UI/Table";

function MyAppointments() {

  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    try {
      const res = await getMyAppointments();
      setAppointments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <div className="ui-page">
      <PatientNavbar />
      <Page title="My Appointments">
        <Card paddedLg>
          <Table
            columns={[
              { key: "appointmentDate", header: "Date" },
              { key: "timeSlot", header: "Time" },
              { key: "token", header: "Token", render: (a) => a.queueEntry?.tokenNumber ?? "—" },
              { key: "status", header: "Status", render: (a) => String(a.queueEntry?.status ?? "—").replace("_", " ") },
              { key: "actions", header: "Actions", render: () => <span style={{ color: "var(--muted)" }}>—</span> }
            ]}
            rows={appointments}
            rowKey={(a) => a.id}
          />
        </Card>
      </Page>
    </div>
  );
}

export default MyAppointments;