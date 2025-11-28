import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function ParentDashboard() {
  const [students, setStudents] = useState([]);
  const [reports, setReports] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    (async () => {
      setStudents((await api.get("/students/my")).data);
      setReports((await api.get("/reports/my")).data);
      setAttendance((await api.get("/attendance/my")).data);
    })();
  }, []);

  return (
    <div>
      <h2>Parent Dashboard</h2>

      <h3>Children</h3>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} — {s.rollNo} — {s.className}
          </li>
        ))}
      </ul>

      <h3>Reports</h3>
      <ul>
        {reports.map((r) => (
          <li key={r.id}>
            {r.student?.name} — {r.term} — {r.gradesJson}
          </li>
        ))}
      </ul>

      <h3>Attendance</h3>
      <ul>
        {attendance.map((a) => (
          <li key={a.id}>
            {a.student?.name} — {a.date} — {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
