import { useState, useEffect } from "react";
import { createLeave, updateLeave } from "../services/leaveService";

function LeaveForm({ setOpen, fetchLeaves, selectedLeave }) {
  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    comments: "",
  });

  useEffect(() => {
    if (selectedLeave) {
      setFormData({
        leaveType: selectedLeave.leaveType || "",
        startDate: selectedLeave.fromDate || "",
        endDate: selectedLeave.toDate || "",
        comments: selectedLeave.reason || "",
      });
    }
  }, [selectedLeave]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const user =
        JSON.parse(localStorage.getItem("employee")) ||
        JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login again");
        return;
      }

      const payload = {
        employeeName: user.email.split("@")[0],
        employeeEmail: user.email,
        leaveType: formData.leaveType,
        fromDate: formData.startDate,
        toDate: formData.endDate,
        reason: formData.comments,
      };

      if (selectedLeave) {
        await updateLeave(selectedLeave._id, payload);
      } else {
        await createLeave({
          ...payload,
          status: "Pending",
        });
      }

      await fetchLeaves();
      setOpen(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg,#4f46e5,#3b82f6)",
          padding: "20px 24px",
          color: "#fff",
          position: "relative",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "'DM Serif Display', serif",
            fontSize: "20px",
            fontWeight: "400",
            lineHeight: "1",
            letterSpacing: "-0.5px",
          }}
        >
          {selectedLeave ? "Edit Leave" : "Apply for Leave"}
        </h2>

        <p
          style={{
            marginTop: "8px",
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            fontWeight: "400",
            opacity: 0.9,
          }}
        >
          Submit a request for manager approval
        </p>

        <button
          onClick={() => setOpen(false)}
          style={{
            position: "absolute",
            top: "18px",
            right: "20px",
            background: "transparent",
            border: "none",
            color: "#fff",
            fontSize: "22px",
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div
        style={{
          padding: "20px",
        }}
      >
        {/* Leave Type */}
        <div style={{ marginBottom: "24px" }}>
          <label style={labelStyle}>LEAVE TYPE</label>

          <select
            name="leaveType"
            value={formData.leaveType}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select leave type...</option>

            <option value="Annual Leave">Annual Leave</option>

            <option value="Sick Leave">Sick Leave</option>

            <option value="Personal Leave">Personal Leave</option>

            <option value="Maternity / Paternity Leave">
              Maternity / Paternity Leave
            </option>

            <option value="Compassionate Leave">Compassionate Leave</option>

            <option value="Unpaid Leave">Unpaid Leave</option>
          </select>
        </div>

        {/* Dates */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "18px",
            marginBottom: "24px",
          }}
        >
          <div>
            <label style={labelStyle}>FROM DATE</label>

            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>TO DATE</label>

            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Reason */}
        <div>
          <label style={labelStyle}>REASON</label>

          <textarea
            name="comments"
            rows="5"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Briefly describe the reason for your leave..."
            style={{
              ...inputStyle,
              resize: "none",
            }}
          />
        </div>

        {/* Checkbox */}
        <div
          style={{
            marginTop: "20px",
          }}
        >
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "#334155",
            }}
          >
            <input type="checkbox" />
            Notify line manager via email
          </label>
        </div>

        <hr
          style={{
            margin: "24px 0",
            border: "none",
            borderTop: "1px solid #e2e8f0",
          }}
        />

        {/* Footer */}
        <div
          style={{
            margin: "24px 0",

            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
          }}
        >
          <button
            onClick={() => setOpen(false)}
            style={{
              padding: "12px 24px",
              borderRadius: "14px",
              border: "1px solid #dbe4ff",
              background: "#eef2ff",
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              fontWeight: "500",
            }}
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            style={{
              padding: "12px 24px",
              borderRadius: "14px",
              border: "none",
              background: "#4f46e5",
              color: "#fff",
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 6px 18px rgba(79,70,229,.25)",
            }}
          >
            {selectedLeave ? "Update Request" : "Submit Request"}
          </button>
        </div>
      </div>
    </>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  fontFamily: "Inter, sans-serif",
  fontSize: "12px",
  fontWeight: "600",
  color: "#6b7280",
  letterSpacing: "0.06em",
};
const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "12px",
  border: "1px solid #dbe4ff",
  background: "#f8faff",
  fontFamily: "Inter, sans-serif",
  fontSize: "14px",
  fontWeight: "500",
  color: "#0f172a",
  boxSizing: "border-box",
};
export default LeaveForm;
