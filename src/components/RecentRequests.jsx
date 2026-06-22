function RecentRequests({ requests, isHr }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        margin: "24px",
        overflow: "hidden",
      }}
    >
      <h2
        style={{
          padding: "20px",
        }}
      >
        Recent Requests
      </h2>

      <table
        style={{
          width: "100%",
        }}
      >
        <thead>
          <tr>
            {isHr && <th>Employee</th>}
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {requests?.map((leave) => (
            <tr key={leave._id}>
              {isHr && <td>{leave.employeeName}</td>}

              <td>{leave.leaveType}</td>

              <td>{new Date(leave.fromDate).toLocaleDateString()}</td>

              <td>{new Date(leave.toDate).toLocaleDateString()}</td>

              <td>{leave.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentRequests;
