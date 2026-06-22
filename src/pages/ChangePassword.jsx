import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../services/authService";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await changePassword(formData.password);

      const employee = JSON.parse(localStorage.getItem("employee"));

      employee.isFirstLogin = false;

      localStorage.setItem("employee", JSON.stringify(employee));

      alert("Password changed successfully");

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftSection}>
        <h1 style={styles.logo}>Tesseract Apps</h1>

        <h2 style={styles.heading}>Leave Management System</h2>

        <p style={styles.subText}>
          Please change your temporary password before continuing.
        </p>
      </div>

      <div style={styles.rightSection}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.loginTitle}>Change Password</h2>

          <div style={styles.inputGroup}>
            <label>New Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter New Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.loginBtn}>
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    fontFamily: "Arial, sans-serif",
  },

  leftSection: {
    flex: 1,
    background: "#1c3153",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
  },

  logo: {
    margin: 0,
    fontSize: "38px",
  },

  heading: {
    marginTop: "20px",
    fontSize: "32px",
  },

  subText: {
    marginTop: "10px",
    fontSize: "16px",
    color: "#d9d9d9",
  },

  rightSection: {
    flex: 1,
    background: "#f4f6f9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  form: {
    width: "400px",
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },

  loginTitle: {
    textAlign: "center",
    marginBottom: "30px",
  },

  inputGroup: {
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    boxSizing: "border-box",
  },

  loginBtn: {
    width: "100%",
    padding: "12px",
    background: "#1c3153",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "10px",
  },
};

export default ChangePassword;
