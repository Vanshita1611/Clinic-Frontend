import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PatientNavbar from "./PatientNavbar";
import { getMyPrescriptions } from "../services/prescriptionService";
import { getMyReports } from "../services/reportService";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";

function PatientDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [pRes, rRes] = await Promise.all([
          getMyPrescriptions(),
          getMyReports()
        ]);
        setPrescriptions(pRes.data || []);
        setReports(rRes.data || []);
      } catch (e) {
        setPrescriptions([]);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="ui-page">
      <PatientNavbar />

      <Page title="Patient Dashboard" subtitle="Your prescriptions and reports will appear here.">
        <Card paddedLg style={{ maxWidth: 980 }}>
          <h3 style={{ marginTop: 0 }}>Welcome</h3>
          <p style={{ color: "var(--muted)" }}>
            Use the menu to book an appointment, view your appointments, prescriptions, or medical reports.
          </p>
        </Card>

        {/* Prescriptions + Reports preview */}
        <div className="ui-grid2" style={{ maxWidth: 980, marginTop: 16 }}>
          <Card paddedLg>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0 }}>Prescriptions</h3>
              <Link to="/my-prescriptions" style={{ fontWeight: 700, color: "#1f7a63" }}>
                View all
              </Link>
            </div>

            {loading ? (
              <p style={{ color: "var(--muted)" }}>Loading…</p>
            ) : prescriptions.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No prescriptions yet.</p>
            ) : (
              <ul style={{ marginTop: "12px" }}>
                {prescriptions.slice(0, 3).map((p) => (
                  <li key={p.id} style={{ marginBottom: "8px" }}>
                    <strong>{p.medicines}</strong>
                    {p.notes ? <> — {p.notes}</> : null}
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card paddedLg>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0 }}>Reports</h3>
              <Link to="/my-reports" style={{ fontWeight: 700, color: "#1f7a63" }}>
                View all
              </Link>
            </div>

            {loading ? (
              <p style={{ color: "var(--muted)" }}>Loading…</p>
            ) : reports.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No reports yet.</p>
            ) : (
              <ul style={{ marginTop: "12px" }}>
                {reports.slice(0, 3).map((r) => (
                  <li key={r.id} style={{ marginBottom: "8px" }}>
                    <strong>Diagnosis:</strong> {r.diagnosis || "—"}{" "}
                    <span style={{ color: "var(--muted)" }}>
                      | <strong>Tests:</strong> {r.tests || "—"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </Page>
    </div>
  );
}

export default PatientDashboard;