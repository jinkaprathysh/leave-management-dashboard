import React from "react";

function ProfileCard({ profile, onEdit }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {/* Header Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <img
          src="https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHVzZXJ8ZW58MHx8MHx8fDA%3D"
          alt="profile"
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div>
          <h2 style={{ margin: 0 }}>{profile.name}</h2>
          <p style={{ margin: "5px 0" }}>{profile.designation}</p>
          <p style={{ margin: "5px 0", color: "#666" }}>
            Employee ID: {profile.employeeId}
          </p>
        </div>
        <button
          onClick={onEdit}
          style={{
            padding: "10px 16px",
            background: "#1c3153",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            alignSelf: "flex-start",
            justifySelf: "flex-end",
          }}
        >
          Edit Profile
        </button>
      </div>

      <hr />

      {/* Contact Information */}
      <h3>Contact Information</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <strong>Phone</strong>
          <p>{profile.phone}</p>
        </div>

        <div>
          <strong>Email</strong>
          <p>{profile.email}</p>
        </div>

        <div>
          <strong>Location</strong>
          <p>{profile.location}</p>
        </div>

        <div>
          <strong>Joining Date</strong>
          <p>{profile.joiningDate}</p>
        </div>
      </div>

      <hr />

      {/* General Information */}
      <h3>General Information</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <strong>Department</strong>
          <p>{profile.department}</p>
        </div>

        <div>
          <strong>Designation</strong>
          <p>{profile.designation}</p>
        </div>

        <div>
          <strong>Shift</strong>
          <p>{profile.shift}</p>
        </div>

        <div>
          <strong>Manager</strong>
          <p>{profile.manager}</p>
        </div>

        <div>
          <strong>Employment Type</strong>
          <p>{profile.employmentType}</p>
        </div>
      </div>

      <hr />

      {/* Contract Information */}
      <h3>Contract Information</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        <div>
          <strong>Contract Type</strong>
          <p>{profile.contractType}</p>
        </div>

        <div>
          <strong>Contract Period</strong>
          <p>{profile.period}</p>
        </div>

        <div>
          <strong>Start Date</strong>
          <p>{profile.startDate}</p>
        </div>

        <div>
          <strong>End Date</strong>
          <p>{profile.endDate}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
