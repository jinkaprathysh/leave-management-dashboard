import React, { useEffect, useState } from "react";
import { getLeaves, updateLeaveStatus } from "../services/leaveService";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

function LeaveManagement() {
  const [leaves, setLeaves] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");

  const recordsPerPage = 10;

  const totalPages = Math.ceil(leaves.length / recordsPerPage);

  const startIndex = (currentPage - 1) * recordsPerPage;

  const paginatedLeaves = leaves.slice(startIndex, startIndex + recordsPerPage);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await getLeaves();
      setLeaves(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };
  const handleStatusChange = async (id, status) => {
    try {
      await updateLeaveStatus(id, status);
      fetchLeaves();
    } catch (error) {
      console.log(error);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return {
          background: "#DCFCE7",
          color: "#15803D",
        };

      case "Rejected":
        return {
          background: "#FEE2E2",
          color: "#DC2626",
        };

      default:
        return {
          background: "#FEF3C7",
          color: "#D97706",
        };
    }
  };

  const openConfirmation = (leave, status) => {
    setSelectedLeave(leave);
    setSelectedStatus(status);
    setConfirmOpen(true);
  };

  const confirmStatusChange = async () => {
    try {
      await updateLeaveStatus(selectedLeave._id, selectedStatus);

      setConfirmOpen(false);
      setSelectedLeave(null);
      setSelectedStatus("");

      fetchLeaves();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "calc(100vh - 70px)",
        padding: "10px 24px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}

      <div style={{ marginBottom: "10px" }}>
        <h1
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "24px",
            color: "#0f172a",
            margin: 0,
          }}
        >
          Leave Management
        </h1>

        <p
          style={{
            color: "#64748b",
            marginTop: "8px",
            fontSize: "14px",
          }}
        >
          Manage employee leave requests and approvals
        </p>
      </div>

      {/* Table Card */}

      <div
        style={{
          background: "#fff",
          borderRadius: "24px",
          overflow: "hidden",
          border: "1px solid #e2e8f0",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#f8fafc",
              }}
            >
              <th style={headerStyle}>EMPLOYEE</th>
              <th style={headerStyle}>EMAIL</th>
              <th style={headerStyle}>LEAVE TYPE</th>
              <th style={headerStyle}>FROM</th>
              <th style={headerStyle}>TO</th>
              <th style={headerStyle}>REASON</th>
              <th style={headerStyle}>STATUS</th>
              <th
                style={{
                  ...headerStyle,
                }}
              >
                ACTION
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedLeaves.map((leave) => (
              <tr
                key={leave._id}
                style={{
                  borderTop: "1px solid #e2e8f0",
                }}
              >
                <td style={cellStyle}>{leave.employeeName}</td>

                <td
                  style={{
                    ...cellStyle,
                    color: "#64748b",
                  }}
                >
                  {leave.employeeEmail}
                </td>

                <td style={cellStyle}>{leave.leaveType}</td>

                <td style={cellStyle}>{formatDate(leave.fromDate)}</td>
                <td style={cellStyle}>{formatDate(leave.toDate)}</td>

                <td style={cellStyle}>{leave.reason}</td>

                <td style={cellStyle}>
                  <span
                    style={{
                      ...getStatusStyle(leave.status),
                      padding: "6px 14px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {leave.status}
                  </span>
                </td>
                <td
                  style={{
                    ...cellStyle,
                    textAlign: "center",
                    width: "120px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                  >
                    <button
                      disabled={leave.status === "Approved"}
                      onClick={() => openConfirmation(leave, "Approved")}
                      style={{
                        background:
                          leave.status === "Approved" ? "#F1F5F9" : "#DCFCE7",
                        color:
                          leave.status === "Approved" ? "#94A3B8" : "#15803D",
                        border: "none",
                        borderRadius: "999px",
                        padding: "8px 14px",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor:
                          leave.status === "Approved"
                            ? "not-allowed"
                            : "pointer",
                      }}
                    >
                      Approve
                    </button>

                    <button
                      disabled={leave.status === "Rejected"}
                      onClick={() => openConfirmation(leave, "Rejected")}
                      style={{
                        background:
                          leave.status === "Rejected" ? "#F1F5F9" : "#FEE2E2",
                        color:
                          leave.status === "Rejected" ? "#94A3B8" : "#DC2626",
                        border: "none",
                        borderRadius: "999px",
                        padding: "8px 14px",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor:
                          leave.status === "Rejected"
                            ? "not-allowed"
                            : "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {leaves.length === 0 && (
              <tr>
                <td
                  colSpan="8"
                  style={{
                    textAlign: "center",
                    padding: "40px",
                    color: "#94a3b8",
                  }}
                >
                  No leave requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div
        style={{
          marginTop: "auto",
          paddingTop: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
          style={paginationBtn}
        >
          Previous
        </button>

        <span
          style={{
            fontSize: "14px",
            fontWeight: "600",
            color: "#475569",
          }}
        >
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage((prev) => prev + 1)}
          style={paginationBtn}
        >
          Next
        </button>
      </div>
      {confirmOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "16px",
              width: "400px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                marginBottom: "12px",
              }}
            >
              Confirm Action
            </h3>

            <p>Are you sure you want to {selectedStatus} this leave request?</p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => setConfirmOpen(false)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  border: "1px solid #CBD5E1",
                  background: "#fff",
                  cursor: "pointer",
                }}
              >
                No
              </button>

              <button
                onClick={confirmStatusChange}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#4f46e5",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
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
const paginationBtn = {
  padding: "10px 18px",
  borderRadius: "12px",
  border: "1px solid #E2E8F0",
  background: "#FFFFFF",
  color: "#334155",
  fontWeight: "600",
  cursor: "pointer",
};
export default LeaveManagement;
