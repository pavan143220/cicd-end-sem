import React, { useState } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  const [user, setUser] = useState(() => {
    if (!localStorage.getItem("token")) return null;
    return {
      username: localStorage.getItem("username"),
      role: localStorage.getItem("role"),
    };
  });

  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate("/");
  };

  return (
    <div className="dashboard">
      <nav className="sidebar">
        <h3>STUDENT REPORT</h3>

        {user ? (
          <>
            <p>{user.username} ({user.role})</p>

            {user.role === "TEACHER" && <Link to="/teacher">Teacher Panel</Link>}
            {user.role === "STUDENT" && <Link to="/student">Student Panel</Link>}
            {user.role === "PARENT" && <Link to="/parent">Parent Panel</Link>}

            <button onClick={logout} className="btn-logout">Logout</button>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected routes */}
          <Route
            path="/teacher"
            element={user?.role === "TEACHER" ? <TeacherDashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/student"
            element={user?.role === "STUDENT" ? <StudentDashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/parent"
            element={user?.role === "PARENT" ? <ParentDashboard /> : <Navigate to="/login" />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
