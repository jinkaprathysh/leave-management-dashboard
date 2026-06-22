import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import LeaveHistory from "../pages/LeaveHistory";
import ApplyLeave from "../pages/ApplyLeave";
import Login from "../pages/Login";
import EmployeeManagement from "../pages/EmployeeManagement";
import LeaveManagement from "../pages/LeaveManagement";
import Calendar from "../pages/Calendar";
import ChangePassword from "../pages/ChangePassword";
import HrDashboard from "../pages/HrDashboard";
import EmployeeDashboard from "../pages/EmployeeDashboard";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />

        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/leave-history" element={<LeaveHistory />} />
          <Route path="/applyleave" element={<ApplyLeave />} />
          <Route path="/employee-management" element={<EmployeeManagement />} />
          <Route path="/leave-management" element={<LeaveManagement />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/Hrdashboard" element={<HrDashboard />} />
          <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
