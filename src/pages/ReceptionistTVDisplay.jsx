import React, { useEffect, useMemo, useState } from "react";
import ReceptionistNavbar from "./ReceptionistNavbar";
import { getQueueForDate } from "../services/receptionistService";
import Card from "../components/UI/Card";

function ReceptionistTVDisplay() {
  const [queue, setQueue] = useState([]);
  const [date] = useState(new Date().toISOString().split("T")[0]);

  const getTokenNumber = (item) =>
    item?.tokenNumber ?? item?.queueEntry?.tokenNumber ?? "";

  const getPatientName = (item) =>
    item?.patientName ??
    item?.patient?.name ??
    item?.patient?.fullName ??
    item?.appointment?.patientName ??
    item?.appointment?.patient?.name ??
    "";

  const getStatus = (item) =>
    item?.status ?? item?.queueEntry?.status ?? "";

  const activeTokens = useMemo(() => {
    return (queue || [])
      .filter((q) => ["waiting", "in_progress"].includes(getStatus(q)))
      .sort((a, b) => (getTokenNumber(a) || 0) - (getTokenNumber(b) || 0));
  }, [queue]);

  const loadQueue = async () => {
    try {
      const res = await getQueueForDate(date);
      setQueue(res.data || []);
    } catch (e) {
      setQueue([]);
    }
  };

  useEffect(() => {
    loadQueue();
    const t = setInterval(() => loadQueue(), 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="ui-page" style={{ background: "#0b1220" }}>
      <ReceptionistNavbar />

      <div className="ui-container">
        <h1 className="ui-title" style={{ color: "white", marginBottom: 14 }}>Now Serving</h1>

        {activeTokens.length === 0 ? (
          <Card paddedLg style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.85)" }}>
            No active tokens.
          </Card>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "18px"
            }}
          >
            {activeTokens.map((q, idx) => (
              <Card
                key={q?.id ?? `${getTokenNumber(q)}-${idx}`}
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "white"
                }}
              >
                <div style={{ fontSize: "44px", fontWeight: 900, letterSpacing: "1px" }}>
                  {getTokenNumber(q)}
                </div>
                <div style={{ opacity: 0.9, marginTop: "6px" }}>
                  {getPatientName(q) || "Patient"}
                </div>
                <div style={{ marginTop: "10px", opacity: 0.75, textTransform: "capitalize" }}>
                  {String(getStatus(q)).replace("_", " ")}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ReceptionistTVDisplay;

