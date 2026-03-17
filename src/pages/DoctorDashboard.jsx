import React, { useEffect, useState } from "react";
import DoctorNavbar from "./DoctorNavbar";
import { getDoctorQueue } from "../services/doctorService";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import Select from "../components/UI/Select";

function DoctorDashboard() {
  const [queue, setQueue] = useState([]);
  const [activeForm, setActiveForm] = useState(null); // {type, appointmentId}
  const [formData, setFormData] = useState({ medicines: "", notes: "", diagnosis: "", tests: "", remarks: "" });
  const [selectedPatient, setSelectedPatient] = useState(null); // For navbar form

  // Load today's queue
  const loadQueue = async () => {
    try {
      const res = await getDoctorQueue();
      setQueue(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadQueue();
    const interval = setInterval(loadQueue, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "waiting": return "#ffd966";
      case "in_progress": return "#3399ff";
      case "done": return "#33cc33";
      case "skipped": return "#ff6666";
      default: return "#ccc";
    }
  };

  const handleSubmit = async () => {
    let appointmentId = activeForm.appointmentId || selectedPatient?.appointmentId;
    if (!appointmentId) { alert("Select a patient"); return; }

    try {
      if (activeForm.type === "prescription") {
        await fetch(`https://cmsback.sampaarsh.cloud/prescriptions/${appointmentId}`, {
          method: "POST",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ medicines: formData.medicines, notes: formData.notes })
        });
      } else if (activeForm.type === "report") {
        await fetch(`https://cmsback.sampaarsh.cloud/reports/${appointmentId}`, {
          method: "POST",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ diagnosis: formData.diagnosis, tests: formData.tests, remarks: formData.remarks })
        });
      }

      alert(`${activeForm.type === "prescription" ? "Prescription" : "Report"} added successfully!`);
      setActiveForm(null);
      setFormData({ medicines: "", notes: "", diagnosis: "", tests: "", remarks: "" });
      setSelectedPatient(null);
      loadQueue();
    } catch (error) {
      console.log(error);
      alert("Failed to submit form");
    }
  };

  return (
    <div className="ui-page">
      <DoctorNavbar onShowForm={(type) => { setActiveForm(type ? { type } : null); setSelectedPatient(null); }} />

      <Page title="Today's Queue" subtitle="Add prescriptions and reports to today’s patients.">

        {/* Patient Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "16px" }}>
          {queue.length === 0 ? (
            <Card paddedLg>
              <p style={{ margin: 0, color: "var(--muted)", fontWeight: 700 }}>No patients in the queue for today.</p>
            </Card>
          ) : (
            queue.map((patient) => (
              <Card key={patient.id} paddedLg>
                <div className="ui-row" style={{ alignItems: "flex-start" }}>
                  <div>
                    <h3 style={{ margin: 0 }}>{patient.patientName}</h3>
                    <div className="ui-help" style={{ marginTop: 6 }}>
                      Token <strong>{patient.tokenNumber}</strong> • Appointment <strong>{patient.appointmentId}</strong>
                    </div>
                  </div>
                  <span
                    style={{
                      background: getStatusColor(patient.status),
                      color: "white",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontWeight: 800,
                      fontSize: "12px",
                      textTransform: "capitalize"
                    }}
                  >
                    {patient.status.replace("_", " ")}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "10px", marginTop: 14 }}>
                  <Button variant="primary" onClick={() => setActiveForm({ type: "prescription", appointmentId: patient.appointmentId })}>
                    Add prescription
                  </Button>
                  <Button variant="secondary" onClick={() => setActiveForm({ type: "report", appointmentId: patient.appointmentId })}>
                    Add report
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Inline Form */}
        {activeForm && (
          <div style={{ marginTop: 18 }}>
            <Card paddedLg>
              <h3 style={{ marginTop: 0 }}>{activeForm.type === "prescription" ? "Add Prescription" : "Add Report"}</h3>

            {/* Navbar form: select patient */}
            {!activeForm.appointmentId && (
              <Select
                label="Select patient"
                value={selectedPatient?.appointmentId || ""}
                onChange={(e) => setSelectedPatient(queue.find(p => p.appointmentId === Number(e.target.value)))}
              >
                <option value="">Select Patient</option>
                {queue.map(p => <option key={p.appointmentId} value={p.appointmentId}>{p.patientName} (Token {p.tokenNumber})</option>)}
              </Select>
            )}

            {/* Form Fields */}
            {activeForm.type === "prescription" ? (
              <>
                <Input label="Medicines" placeholder="e.g. Paracetamol 500mg" value={formData.medicines} onChange={(e) => setFormData({ ...formData, medicines: e.target.value })} />
                <Input label="Notes" placeholder="Any notes" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
              </>
            ) : (
              <>
                <Input label="Diagnosis" placeholder="Diagnosis" value={formData.diagnosis} onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })} />
                <Input label="Tests" placeholder="Tests" value={formData.tests} onChange={(e) => setFormData({ ...formData, tests: e.target.value })} />
                <Input label="Remarks" placeholder="Remarks" value={formData.remarks} onChange={(e) => setFormData({ ...formData, remarks: e.target.value })} />
              </>
            )}

            <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
              <Button variant="primary" onClick={handleSubmit}>Submit</Button>
              <Button variant="secondary" onClick={() => { setActiveForm(null); setSelectedPatient(null); }}>Cancel</Button>
            </div>
            </Card>
          </div>
        )}

      </Page>
    </div>
  );
}

export default DoctorDashboard;