import React, { useState } from "react";

function HolidayModal({ selectedDate, onClose, onSave }) {
  const [formData, setFormData] = useState({
    holidayName: "",
    holidayType: "National Holiday",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      title: formData.holidayName,
      date: selectedDate,
      holidayType: formData.holidayType,
      description: formData.description,
      color: "#28a745",
    });

    setFormData({
      holidayName: "",
      holidayType: "National Holiday",
      description: "",
    });

    onClose();
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h2 style={{ margin: 0 }}>Add Holiday</h2>

          <button onClick={onClose} style={closeBtn}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Holiday Date</label>

            <input
              type="text"
              value={selectedDate}
              disabled
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Holiday Name *</label>

            <input
              type="text"
              name="holidayName"
              placeholder="Enter Holiday Name"
              value={formData.holidayName}
              onChange={handleChange}
              style={inputStyle}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Holiday Type *</label>

            <select
              name="holidayType"
              value={formData.holidayType}
              onChange={handleChange}
              style={inputStyle}
            >
              <option>National Holiday</option>

              <option>Festival Holiday</option>

              <option>Company Holiday</option>

              <option>Optional Holiday</option>
            </select>
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Description</label>

            <textarea
              name="description"
              rows="4"
              placeholder="Enter Description"
              value={formData.description}
              onChange={handleChange}
              style={textareaStyle}
            />
          </div>

          <div style={buttonContainer}>
            <button type="button" onClick={onClose} style={cancelBtn}>
              Cancel
            </button>

            <button type="submit" style={saveBtn}>
              Save Holiday
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.55)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

const modalStyle = {
  width: "600px",
  background: "#fff",
  borderRadius: "16px",
  padding: "25px",
  boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #eee",
  paddingBottom: "15px",
  marginBottom: "20px",
};

const closeBtn = {
  border: "none",
  background: "transparent",
  fontSize: "22px",
  cursor: "pointer",
  color: "#666",
};

const fieldStyle = {
  marginBottom: "18px",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "600",
  color: "#333",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #dcdcdc",
  fontSize: "14px",
  boxSizing: "border-box",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #dcdcdc",
  fontSize: "14px",
  resize: "none",
  boxSizing: "border-box",
};

const buttonContainer = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
  marginTop: "20px",
};

const cancelBtn = {
  padding: "10px 20px",
  border: "1px solid #dcdcdc",
  background: "#fff",
  borderRadius: "8px",
  cursor: "pointer",
};

const saveBtn = {
  padding: "10px 20px",
  background: "#1c3153",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default HolidayModal;
