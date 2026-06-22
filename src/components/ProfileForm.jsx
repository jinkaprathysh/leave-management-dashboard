import { useState } from "react";

function ProfileForm({ setProfile, setOpen }) {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    employeeId: "",
    phone: "",
    email: "",
    location: "",
    joiningDate: "",
    department: "",
    role: "",
    shift: "",
    manager: "",
    employmentType: "",
    contractType: "",
    period: "",
    startDate: "",
    endDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("employeeProfile", JSON.stringify(formData));

    setProfile(formData);

    setOpen(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Employee Profile</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "15px",
        }}
      >
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input
          name="designation"
          placeholder="Designation"
          onChange={handleChange}
        />

        <input
          name="employeeId"
          placeholder="Employee ID"
          onChange={handleChange}
        />

        <input name="phone" placeholder="Phone" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input name="location" placeholder="Location" onChange={handleChange} />

        <input type="date" name="joiningDate" onChange={handleChange} />

        <input
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          name="designation"
          placeholder="Designation"
          onChange={handleChange}
        />

        <input name="shift" placeholder="Shift" onChange={handleChange} />

        <input name="manager" placeholder="Manager" onChange={handleChange} />

        <input
          name="employmentType"
          placeholder="Employment Type"
          onChange={handleChange}
        />

        <input
          name="contractType"
          placeholder="Contract Type"
          onChange={handleChange}
        />

        <input
          name="period"
          placeholder="Contract Period"
          onChange={handleChange}
        />

        <input type="date" name="startDate" onChange={handleChange} />

        <input type="date" name="endDate" onChange={handleChange} />
      </div>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <button type="submit">Submit</button>

        <button type="button" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProfileForm;
