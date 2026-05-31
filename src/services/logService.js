const LOG_KEY = "atms_logs";

// ✅ Get logs
export const getLogs = () => {
  const logs = localStorage.getItem(LOG_KEY);
  return logs ? JSON.parse(logs) : [];
};

// ✅ Save logs
export const saveLogs = (logs) => {
  localStorage.setItem(LOG_KEY, JSON.stringify(logs));
};

// ✅ Add new log
export const logEvent = (action, details = {}, user = "admin") => {
  const newLog = {
    id: crypto?.randomUUID ? crypto.randomUUID() : Date.now() + Math.random(),
    // id: Date.now() + Math.random(),
    action,
    user,
    details,
    timestamp: new Date().toISOString(),
  };

  const logs = getLogs();
  logs.unshift(newLog); // latest on top
  saveLogs(logs);

  console.log("📌 LOG:", newLog);

  // 🚀 FUTURE BACKEND INTEGRATION
  // TODO: Replace this with API call
  /*
  fetch('/api/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newLog)
  });
  */
};

// ✅ Clear logs (optional)
export const clearLogs = () => {
  localStorage.removeItem(LOG_KEY);
};
