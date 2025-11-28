import React, { useEffect, useState } from "react";
import api from "../api/api";

export default function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [className, setClassName] = useState("");

  const loadData = async () => {
    const res = await api.get("/teacher/students");
    setStudents(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();
    await api.post("/teacher/students", { name, rollNo, className });
    setName("");
    setRollNo("");
    setClassName("");
    loadData();
  };

  const blockStudent = async (id, block) => {
    await api.put(`/teacher/students/${id}/block`, { block });
    loadData();
  };

  return (
    <div>
      <h2>Teacher Dashboard</h2>

      <h3>Add Student</h3>
      <form onSubmit={addStudent}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Roll No" value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
        <input placeholder="Class" value={className} onChange={(e) => setClassName(e.target.value)} />
        <button>Add</button>
      </form>

      <h3>Students</h3>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} — {s.rollNo} — {s.className}
            <button onClick={() => blockStudent(s.id, true)}>Block</button>
            <button onClick={() => blockStudent(s.id, false)}>Unblock</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
