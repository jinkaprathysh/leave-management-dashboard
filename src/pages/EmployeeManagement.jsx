import React, { useEffect, useState } from "react";
import EmployeeModal from "../components/EmployeeModal";
import { getEmployees } from "../services/employeeService";

function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div
      style={{
        padding: "15px 24px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "24px",
              color: "#0f172a",
              margin: 0,
            }}
          >
            Employee Management
          </h1>

          <p
            style={{
              color: "#64748b",
              marginTop: "8px",
              fontSize: "14px",
            }}
          >
            Manage company employees and workforce details
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          style={{
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "14px",
            padding: "14px 22px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 6px 18px rgba(79,70,229,.25)",
          }}
        >
          + Create Employee
        </button>
      </div>

      {/* Table */}

      {/* Employee Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
          gap: "20px",
        }}
      >
        {employees.map((employee) => (
          <div
            key={employee._id}
            style={{
              background: "#fff",
              borderRadius: "24px",
              padding: "22px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 2px 10px rgba(15,23,42,0.04)",
            }}
          >
            {/* Avatar */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "20px",
              }}
            >
              {/* Avatar */}

              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "#EEF2FF",
                  color: "#4F46E5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: "700",
                  flexShrink: 0,
                }}
              >
                {employee.firstName?.charAt(0)}
              </div>

              {/* Employee Info */}

              <div>
                <h3
                  style={{
                    margin: 0,
                    // fontFamily: "'DM Serif Display', serif",
                    fontSize: "24px",
                    fontWeight: "600",
                    color: "#0F172A",
                  }}
                >
                  {employee.firstName} {employee.lastName}
                </h3>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "25px",
                    marginTop: "4px",
                    flexWrap: "wrap",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      color: "#64748B",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    {employee.designation}
                  </p>

                  <span
                    style={{
                      background:
                        employee.status === "Inactive" ? "#FEE2E2" : "#DCFCE7",
                      color:
                        employee.status === "Inactive" ? "#DC2626" : "#15803D",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      fontSize: "11px",
                      fontWeight: "600",
                      lineHeight: 1,
                    }}
                  >
                    {employee.status || "Active"}
                  </span>
                </div>
              </div>
            </div>
            <InfoRow label="Employee ID" value={employee.employeeId} />

            <InfoRow label="Email" value={employee.email} />

            <InfoRow label="Department" value={employee.department} />

            <InfoRow label="Role" value={employee.role} />
          </div>
        ))}

        {employees.length === 0 && (
          <div
            style={{
              gridColumn: "1/-1",
              textAlign: "center",
              padding: "60px",
              color: "#94A3B8",
            }}
          >
            No Employees Found
          </div>
        )}
      </div>

      <EmployeeModal
        open={open}
        onClose={() => setOpen(false)}
        refreshEmployees={fetchEmployees}
      />
    </div>
  );
}
function InfoRow({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "7px 0",
        borderBottom: "1px solid #F1F5F9",
        fontSize: "14px",
      }}
    >
      <span
        style={{
          color: "#64748B",
        }}
      >
        {label}
      </span>

      <span
        style={{
          color: "#0F172A",
          fontWeight: "600",
        }}
      >
        {value}
      </span>
    </div>
  );
}
const headerStyle = {
  padding: "18px 20px",
  textAlign: "left",
  fontSize: "12px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#64748b",
  fontWeight: "600",
};

const cellStyle = {
  padding: "22px 20px",
  fontSize: "14px",
  color: "#0f172a",
  fontWeight: "500",
};

export default EmployeeManagement;
