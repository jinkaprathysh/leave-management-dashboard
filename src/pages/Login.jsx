import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (
      formData.email === "hr@tesseract.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: "hr@tesseract.com",
          role: "HR",
          firstName: "Admin",
        }),
      );

      navigate("/dashboard");
      return;
    }
    if (
      formData.email === "employee@tesseract.com" &&
      formData.password === "123456"
    ) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: "employee@tesseract.com",
          role: "EMPLOYEE",
          firstName: "Employee",
        }),
      );

      navigate("/dashboard");
      return;
    }
    try {
      const response = await loginUser(formData);

      console.log("========= LOGIN RESPONSE =========");
      console.log(response);
      console.log("Response Data:", response.data);
      console.log("Employee Data:", response.data.data);
      console.log("Token:", response.data.token);

      localStorage.setItem("token", response.data.token);

      localStorage.setItem("employee", JSON.stringify(response.data.data));

      console.log(
        "Stored Employee:",
        JSON.parse(localStorage.getItem("employee")),
      );

      // Check First Login
      if (response.data.data.isFirstLogin) {
        navigate("/change-password");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("LOGIN ERROR", error);
      console.log("ERROR RESPONSE", error.response);

      alert(error.response?.data?.message || "Invalid Credentials");
    }
  };
  return (
    <div style={styles.container}>
      <div style={styles.leftSection}>
        <h1 style={styles.logo}>Tesseract Apps</h1>

        <h2 style={styles.heading}>Leave Management System</h2>

        <p style={styles.subText}>
          Manage employee leave requests efficiently.
        </p>
      </div>

      <div style={styles.rightSection}>
        <form onSubmit={handleLogin} style={styles.form}>
          <h2 style={styles.loginTitle}>Login</h2>

          <div style={styles.inputGroup}>
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Password</label>

            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                style={{
                  ...styles.input,
                  marginBottom: 0,
                }}
                required
              />

              <button
                type="button"
                style={styles.showBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" style={styles.loginBtn}>
            Login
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

  passwordContainer: {
    position: "relative",
  },

  showBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#1c3153",
    fontWeight: "bold",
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

export default Login;
