import React from "react";
import ProfileIllustration from "../assets/profile-data-not-css.svg";

function Profile() {
  const employee =
    JSON.parse(localStorage.getItem("employee")) ||
    JSON.parse(localStorage.getItem("user"));

  if (!employee) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>No Employee Data Found</h2>
      </div>
    );
  }

  // HR VIEW ONLY
  if (employee?.role?.toLowerCase() === "hr") {
    return (
      <div
        style={{
          // minHeight: "100vh",
          // background: "#F8FAFC",
          padding: "24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1400px",
            // minHeight: "85vh",
            // background: "#EEF2FF",
            borderRadius: "32px",
            // border: "1px solid #C7D2FE",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
            textAlign: "center",
          }}
        >
          <img
            src={ProfileIllustration}
            alt="HR Dashboard"
            style={{
              width: "550px",
              maxWidth: "100%",
              height: "auto",
            }}
          />

          <h1
            style={{
              marginTop: "30px",
              marginBottom: "12px",
              color: "#4338CA",
              fontFamily: "'DM Serif Display', serif",
              fontSize: "28px",
              fontWeight: "400",
            }}
          >
            Human Resources Profile
          </h1>

          <p
            style={{
              color: "#64748B",
              fontSize: "18px",
              fontFamily: "Inter, sans-serif",
              maxWidth: "600px",
              lineHeight: "30px",
              margin: 0,
            }}
          >
            Access your personal profile, work information, designation,
            department details, and employment records from a single dashboard.
          </p>
        </div>
      </div>
    );
  }

  // EMPLOYEE PROFILE VIEW
  return (
    <div
      style={{
        padding: "24px",
        // background: "#F8FAFC",
      }}
    >
      {/* Header */}

      <div
        style={{
          background: "linear-gradient(135deg,#4F46E5,#6366F1)",
          borderRadius: "24px",
          padding: "32px",
          color: "#fff",
          marginBottom: "24px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: "'DM Serif Display', serif",
            fontSize: "20px",
            fontWeight: "400",
          }}
        >
          {employee.firstName} {employee.lastName}
        </h1>

        <p
          style={{
            marginTop: "10px",
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            opacity: 0.9,
          }}
        >
          {employee.designation || "Employee"}
        </p>
      </div>

      {/* Content */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "850px",
          margin: "0 auto",
        }}
      >
        {/* Personal Information */}

        <div style={cardStyle}>
          <h2 style={headingStyle}>Personal Information</h2>

          <InfoRow label="Employee ID" value={employee.employeeId || "-"} />

          <InfoRow
            label="Full Name"
            value={`${employee.firstName || ""} ${employee.lastName || ""}`}
          />

          <InfoRow label="Email" value={employee.email || "-"} />
        </div>

        {/* Work Information */}

        <div style={cardStyle}>
          <h2 style={headingStyle}>Work Information</h2>

          <InfoRow label="Role" value={employee.role || "-"} />

          <InfoRow label="Department" value={employee.department || "-"} />

          <InfoRow label="Designation" value={employee.designation || "-"} />

          <InfoRow
            label="Joining Date"
            value={
              employee.joiningDate
                ? new Date(employee.joiningDate).toLocaleDateString("en-GB")
                : "-"
            }
          />
        </div>

        {/* Leave Balance */}

        <div style={cardStyle}>
          <h2 style={headingStyle}>Leave Balance</h2>

          <InfoRow
            label="Annual Leave"
            value={`${employee?.leaveBalance?.annual || 0} Days`}
          />

          <InfoRow
            label="Sick Leave"
            value={`${employee?.leaveBalance?.sick || 0} Days`}
          />

          <InfoRow
            label="Casual Leave"
            value={`${employee?.leaveBalance?.casual || 0} Days`}
          />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 0",
        borderBottom: "1px solid #F1F5F9",
      }}
    >
      <span
        style={{
          color: "#64748B",
          fontSize: "14px",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {label}
      </span>

      <span
        style={{
          color: "#0F172A",
          fontSize: "14px",
          fontWeight: "600",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {value}
      </span>
    </div>
  );
}

const cardStyle = {
  background: "#FFFFFF",
  borderRadius: "20px",
  padding: "24px",
  border: "1px solid #E2E8F0",
  boxShadow: "0 2px 10px rgba(15,23,42,0.04)",
};

const headingStyle = {
  marginTop: 0,
  marginBottom: "5px",
  fontFamily: "'DM Serif Display', serif",
  fontSize: "20px",
  fontWeight: "400",
  color: "#0F172A",
};

export default Profile;
