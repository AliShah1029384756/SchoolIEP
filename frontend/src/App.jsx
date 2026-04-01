import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import IEPDashboard from "./components/IEPDashboard";
import StudentManagement from "./components/StudentManagement";
import IEPGoals from "./components/IEPGoals";
import ProgressReport from "./components/ProgressReport";

export default function App() {
  return (
    <BrowserRouter>
      <header className="page" style={{ paddingBottom: 0 }}>
        <h1>SchoolIEP</h1>
        <nav className="stack" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", display: "grid" }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/students">Students</Link>
          <Link to="/goals">Goals</Link>
          <Link to="/progress">Progress</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<IEPDashboard />} />
        <Route path="/students" element={<StudentManagement />} />
        <Route path="/goals" element={<IEPGoals />} />
        <Route path="/progress" element={<ProgressReport />} />
      </Routes>
    </BrowserRouter>
  );
}
