function LeaveTable({ leaveRequests, onEdit }) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return {
          background: "#dcfce7",
          color: "#15803d",
        };

      case "Rejected":
        return {
          background: "#fee2e2",
          color: "#dc2626",
        };

      default:
        return {
          background: "#fef3c7",
          color: "#d97706",
        };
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
  const calculateDays = (fromDate, toDate) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);

    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,.04)",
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
            <th style={headerStyle}>LEAVE TYPE</th>
            <th style={headerStyle}>FROM</th>
            <th style={headerStyle}>TO</th>
            <th style={headerStyle}>Days</th>
            <th style={headerStyle}>REASON</th>
            <th style={headerStyle}>STATUS</th>
            <th style={headerStyle}>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {leaveRequests.map((leave) => (
            <tr
              key={leave._id}
              style={{
                borderTop: "1px solid #e2e8f0",
              }}
            >
              <td style={cellStyle}>{leave.leaveType}</td>

              <td style={cellStyle}>{formatDate(leave.fromDate)}</td>

              <td style={cellStyle}>{formatDate(leave.toDate)}</td>
              <td style={cellStyle}>
                {calculateDays(leave.fromDate, leave.toDate)}
              </td>

              <td style={cellStyle}>{leave.reason}</td>

              <td style={cellStyle}>
                <span
                  style={{
                    ...getStatusStyle(leave.status),
                    padding: "6px 12px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  {leave.status}
                </span>
              </td>

              <td style={cellStyle}>
                <button
                  onClick={() => onEdit(leave)}
                  disabled={leave.status !== "Pending"}
                  style={{
                    background:
                      leave.status === "Pending" ? "#eef2ff" : "#f1f5f9",

                    color: leave.status === "Pending" ? "#4f46e5" : "#94a3b8",

                    border: "none",
                    borderRadius: "10px",
                    padding: "8px 16px",
                    fontWeight: "600",
                    cursor:
                      leave.status === "Pending" ? "pointer" : "not-allowed",
                  }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const headerStyle = {
  padding: "18px",
  textAlign: "left",
  color: "#64748b",
  fontSize: "11px",
  fontWeight: "600",
  fontFamily: "Inter, sans-serif",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};
const cellStyle = {
  padding: "20px 18px",
  color: "#0f172a",
  fontFamily: "Inter, sans-serif",
  fontSize: "14px",
  fontWeight: "500",
};

export default LeaveTable;
