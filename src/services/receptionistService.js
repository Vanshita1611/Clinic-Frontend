import api from "../utils/axios";

const toDmy = (yyyyMmDd) => {
  // expects "YYYY-MM-DD" -> "DD/MM/YYYY"
  if (!yyyyMmDd || typeof yyyyMmDd !== "string" || !yyyyMmDd.includes("-")) return null;
  const [y, m, d] = yyyyMmDd.split("-");
  if (!y || !m || !d) return null;
  return `${d}/${m}/${y}`;
};

export const getQueueForDate = async (date) => {
  // Some backends expect YYYY-MM-DD, others expect DD/MM/YYYY
  const primary = await api.get("/queue", { params: { date } });
  const data = primary?.data;
  if (Array.isArray(data) && data.length > 0) return primary;

  const alt = toDmy(date);
  if (!alt) return primary;

  try {
    const secondary = await api.get("/queue", { params: { date: alt } });
    if (Array.isArray(secondary?.data) && secondary.data.length > 0) return secondary;
  } catch (e) {
    // ignore fallback failure, return primary
  }

  return primary;
};

const unique = (arr) => Array.from(new Set(arr.filter(Boolean)));

const statusCandidates = (status) => {
  switch (status) {
    case "in_progress":
      return unique(["in_progress", "inprogress", "inProgress", "ongoing"]);
    case "done":
      return unique(["done", "completed", "complete", "finished"]);
    case "waiting":
      return unique(["waiting", "pending"]);
    case "skipped":
      return unique(["skipped", "skip", "cancelled", "canceled"]);
    default:
      return unique([status]);
  }
};

export const updateQueueStatus = async ({ queueId, appointmentId, status }) => {
  const endpoints = unique([
    queueId ? { method: "patch", url: `/queue/${queueId}`, mode: "queue" } : null,
    queueId ? { method: "patch", url: `/queue/${queueId}/status`, mode: "queue" } : null,
    queueId ? { method: "put", url: `/queue/${queueId}`, mode: "queue" } : null,
    appointmentId ? { method: "patch", url: `/appointments/${appointmentId}`, mode: "appointment" } : null,
    appointmentId ? { method: "patch", url: `/appointments/${appointmentId}/status`, mode: "appointment" } : null
  ]);

  const payloadsFor = (s, mode) =>
    mode === "queue"
      ? [{ status: s }, { queueStatus: s }]
      : [{ status: s }, { appointmentStatus: s }];

  let lastErr = null;

  for (const s of statusCandidates(status)) {
    for (const ep of endpoints) {
      for (const body of payloadsFor(s, ep.mode)) {
        try {
          return await api.request({ method: ep.method, url: ep.url, data: body });
        } catch (err) {
          // If backend says "forbidden", no point trying more variants
          if (err?.response?.status === 403) throw err;
          lastErr = err;
        }
      }
    }
  }

  throw lastErr;
};