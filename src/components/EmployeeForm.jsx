import React, { useState } from "react";
import { createEmployee } from "../services/employeeService";

function EmployeeForm({ onClose, refreshEmployees }) {
  const [formData, setFormData] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    manager: "",
    joiningDate: "",
    status: "Active",
    role: "",
    annualLeave: 24,
    sickLeave: 12,
    casualLeave: 6,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createEmployee(formData);

      refreshEmployees();

      onClose();
    } catch (error) {
      console.log(error);
      alert("Failed to create employee");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: "32px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "18px",
        }}
      >
        <div>
          <label style={labelStyle}>Employee ID</label>

          <input
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            placeholder="Enter employee ID"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>First Name</label>

          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Last Name</label>

          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Email</label>

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Phone</label>

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Department</label>

          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter department"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Designation</label>

          <input
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Enter designation"
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Role</label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Role</option>
            <option value="EMPLOYEE">Employee</option>
            <option value="HR">HR</option>
            <option value="MANAGER">Manager</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <div>
          <label style={labelStyle}>Manager</label>

          <input
            name="manager"
            value={formData.manager}
            onChange={handleChange}
            placeholder="Enter manager"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Joining Date</label>

          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Annual Leaves</label>

          <input
            type="number"
            name="annualLeave"
            value={formData.annualLeave}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Sick Leaves</label>
          <input
            type="number"
            name="sickLeave"
            placeholder="Sick Leaves"
            value={formData.sickLeave}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Casual Leaves</label>

          <input
            type="number"
            name="casualLeave"
            placeholder="Casual Leaves"
            value={formData.casualLeave}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Active">Active</option>

            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "12px",
          marginTop: "32px",
          paddingTop: "24px",
          borderTop: "1px solid #e2e8f0",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            height: "46px",
            padding: "0 28px",
            borderRadius: "16px",
            border: "1px solid #dbeafe",
            background: "#eef2ff",
            color: "#334155",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>

        <button
          type="submit"
          style={{
            height: "46px",
            padding: "0 28px",
            borderRadius: "16px",
            border: "none",
            background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)",
            color: "#fff",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(79,70,229,.35)",
          }}
        >
          Save Employee
        </button>
      </div>
    </form>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontSize: "13px",
  fontWeight: "600",
  letterSpacing: "0.05em",
  color: "#6b7280",
  textTransform: "uppercase",
};

const inputStyle = {
  width: "100%",
  height: "54px",
  borderRadius: "16px",
  border: "1px solid #c7d2fe",
  background: "#f8faff",
  padding: "0 16px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

export default EmployeeForm;
