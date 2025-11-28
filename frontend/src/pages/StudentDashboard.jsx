import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function StudentDashboard() {
  const [info, setInfo] = useState([]);
  const [reports, setReports] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    (async () => {
      const s = await api.get("/students/my");
      const r = await api.get("/reports/my");
      const a = await api.get("/attendance/my");

      setInfo(s.data);
      setReports(r.data);
      setAttendance(a.data);
    })();
  }, []);

  return (
    <div>
      <h2>Student Dashboard</h2>

      <h3>My Info</h3>
      <ul>
        {info.map((s) => (
          <li key={s.id}>{s.name} — {s.rollNo} — {s.className}</li>
        ))}
      </ul>

      <h3>Reports</h3>
      <ul>
        {reports.map((r) => (
          <li key={r.id}>{r.term} — {r.gradesJson}</li>
        ))}
      </ul>

      <h3>Attendance</h3>
      <ul>
        {attendance.map((a) => (
          <li key={a.id}>{a.date} — {a.status}</li>
        ))}
      </ul>
    </div>
  );
}
