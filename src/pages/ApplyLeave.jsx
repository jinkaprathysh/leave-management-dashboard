import { useEffect, useState } from "react";
import LeaveModal from "../components/LeaveModal";
import LeaveTable from "../components/LeaveTable";
import { getLeaves } from "../services/leaveService";

function ApplyLeave() {
  const [open, setOpen] = useState(false);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  const fetchLeaves = async () => {
    try {
      const response = await getLeaves();

      const user =
        JSON.parse(localStorage.getItem("employee")) ||
        JSON.parse(localStorage.getItem("user"));
      const employeeLeaves = response.data.filter(
        (leave) => leave.employeeEmail === user?.email,
      );
      setLeaveRequests(employeeLeaves);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (leave) => {
    setSelectedLeave(leave);
    setOpen(true);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter]);

  const filteredLeaves = leaveRequests.filter((leave) => {
    const matchesSearch =
      leave.leaveType?.toLowerCase().includes(search.toLowerCase()) ||
      leave.reason?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" ? true : leave.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredLeaves.length / recordsPerPage);

  const startIndex = (currentPage - 1) * recordsPerPage;

  const paginatedLeaves = filteredLeaves.slice(
    startIndex,
    startIndex + recordsPerPage,
  );

  return (
    <div
      style={{
        padding: "0 22px 22px 22px",
        display: "flex",
        flexDirection: "column",
        minHeight: "calc(100vh - 120px)", // adjust based on your header height
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "24px",
              fontWeight: "700",
              color: "#0f172a",
              marginBottom: "4px",
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}
          >
            My Leave Requests
          </h1>

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#64748b",
              fontSize: "14px",
              fontWeight: "400",
            }}
          >
            Track and manage all your leave applications
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedLeave(null);
            setOpen(true);
          }}
          style={{
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "14px",
            padding: "14px 24px",
            fontWeight: "600",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            cursor: "pointer",
            boxShadow: "0 6px 18px rgba(79,70,229,.25)",
          }}
        >
          + New Request
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          {["All", "Pending", "Approved", "Rejected"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              style={{
                padding: "10px 18px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                fontWeight: "600",
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                background: filter === item ? "#eef2ff" : "#fff",
                color: filter === item ? "#4f46e5" : "#64748b",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* <input
          type="text"
          placeholder="Search requests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "280px",
            padding: "12px 16px",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            outline: "none",
          }}
        /> */}
      </div>

      {open && (
        <LeaveModal
          setOpen={setOpen}
          fetchLeaves={fetchLeaves}
          selectedLeave={selectedLeave}
        />
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <LeaveTable leaveRequests={paginatedLeaves} onEdit={handleEdit} />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "auto",
            padding: "24px",
            gap: 20,
          }}
        >
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: currentPage === 1 ? "#f3f4f6" : "#fff",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            Previous
          </button>

          <span
            style={{
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Page {currentPage} of {totalPages || 1}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages || totalPages === 0}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: currentPage === totalPages ? "#f3f4f6" : "#fff",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApplyLeave;
