import React, { useEffect, useState } from "react";
import ReceptionistNavbar from "./ReceptionistNavbar";
import { getQueueForDate, updateQueueStatus } from "../services/receptionistService";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";

function ReceptionistDashboard() {
  const [queue, setQueue] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [savingId, setSavingId] = useState(null);
  const [lastError, setLastError] = useState(null);

  // Load queue for the selected date
  const loadQueue = async () => {
    try {
      const res = await getQueueForDate(date);
      setQueue(res.data);
    } catch (error) {
      console.log(error);
      setQueue([]);
    }
  };

  useEffect(() => {
    loadQueue();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  // Map status to colors
  const getStatusColor = (status) => {
    switch (status) {
      case "waiting": return "#ffd966";
      case "in_progress": return "#3399ff";
      case "done": return "#33cc33";
      case "skipped": return "#ff6666";
      default: return "#ccc";
    }
  };

  // Update queue status (works with queueId OR appointmentId)
  const handleStatusChange = async ({ queueId, appointmentId }, newStatus) => {
    try {
      setLastError(null);
      setSavingId(queueId ?? appointmentId ?? null);
      await updateQueueStatus({
        queueId,
        appointmentId,
        status: newStatus
      });
      loadQueue();
    } catch (error) {
      console.log(error);
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to update status";
      setLastError(msg);
      alert(msg);
    } finally {
      setSavingId(null);
    }
  };

  const getQueueId = (item) =>
    item?.id ??
    item?.queueId ??
    item?.queueEntryId ??
    item?.queueEntry?.id;

  const getTokenNumber = (item) =>
    item?.tokenNumber ?? item?.queueEntry?.tokenNumber ?? "N/A";

  const getPatientName = (item) =>
    item?.patientName ??
    item?.patient?.name ??
    item?.patient?.fullName ??
    item?.appointment?.patientName ??
    item?.appointment?.patient?.name ??
    "N/A";

  const getTimeSlot = (item) =>
    item?.slot ?? item?.timeSlot ?? item?.appointment?.timeSlot ?? "N/A";

  const getStatus = (item) =>
    item?.status ?? item?.queueEntry?.status ?? "waiting";

  const getAppointmentId = (item) =>
    item?.appointmentId ?? item?.appointment?.id ?? item?.appointment?.appointmentId;

  return (
    <div className="ui-page">
      <ReceptionistNavbar />

      <Page title="Queue (manage)">
        {lastError ? <div className="ui-alert ui-alertError">{lastError}</div> : null}

        <Card paddedLg style={{ maxWidth: 980, marginBottom: 16 }}>
          <div style={{ maxWidth: 340 }}>
            <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </Card>

        <Card paddedLg style={{ maxWidth: 980 }}>
          {queue.length === 0 ? (
            <p style={{ margin: 0, color: "var(--muted)", fontWeight: 700 }}>No queue for this date.</p>
          ) : (
            <div className="ui-tableWrap">
              <table className="ui-table">
                <thead>
                  <tr>
                    <th className="ui-th">Token</th>
                    <th className="ui-th">Patient</th>
                    <th className="ui-th">Phone</th>
                    <th className="ui-th">Time slot</th>
                    <th className="ui-th">Status</th>
                    <th className="ui-th">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {queue.map((item, idx) => {
                    const qid = getQueueId(item);
                    const status = getStatus(item);
                    const apptId = getAppointmentId(item) ?? null;
                    const actionKey = qid ?? apptId;
                    const saving = savingId === actionKey;
                    const phone =
                      item?.phone ??
                      item?.patient?.phone ??
                      item?.patient?.mobile ??
                      item?.appointment?.patient?.phone ??
                      "—";

                    return (
                      <tr key={qid ?? item?.id ?? `${idx}`}>
                        <td className="ui-td">{getTokenNumber(item)}</td>
                        <td className="ui-td">{getPatientName(item)}</td>
                        <td className="ui-td">{phone || "—"}</td>
                        <td className="ui-td">{getTimeSlot(item)}</td>
                        <td className="ui-td">
                          <span
                            style={{
                              background: getStatusColor(status),
                              color: "white",
                              padding: "4px 10px",
                              borderRadius: "999px",
                              fontWeight: 800,
                              fontSize: "12px",
                              textTransform: "capitalize"
                            }}
                          >
                            {String(status).replace("_", " ")}
                          </span>
                        </td>
                        <td className="ui-td">
                          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                            <Button
                              variant="primary"
                              disabled={(!qid && !apptId) || saving}
                              onClick={() =>
                                handleStatusChange(
                                  { queueId: qid ?? null, appointmentId: apptId ?? null },
                                  status === "waiting" ? "in_progress" : "done"
                                )
                              }
                            >
                              {saving ? "Saving…" : status === "waiting" ? "In progress" : "Done"}
                            </Button>
                            <Button
                              variant="secondary"
                              disabled={(!qid && !apptId) || saving}
                              onClick={() =>
                                handleStatusChange(
                                  { queueId: qid ?? null, appointmentId: apptId ?? null },
                                  "skipped"
                                )
                              }
                              title="Skip"
                              style={{ padding: "10px 12px" }}
                            >
                              Skip
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </Page>
    </div>
  );
}

export default ReceptionistDashboard;