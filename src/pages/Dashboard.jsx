import React, { useEffect, useState } from "react";

import {
  getDashboardData,
  getLeaveUsage,
  getUpcomingHolidays,
  getHrDashboard,
} from "../services/dashboardService";
import NotificationBell from "../components/NotificationBell";
import BeachAccessOutlinedIcon from "@mui/icons-material/BeachAccessOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import HighlightOffOutlinedIcon from "@mui/icons-material/HighlightOffOutlined";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { useNavigate } from "react-router-dom";
import LeaveStatusChart from "../components/LeaveStatusChart";
function Dashboard() {
  const [pendingLeaves, setPendingLeaves] = useState(0);

  const [approvedLeaves, setApprovedLeaves] = useState(0);

  const [rejectedLeaves, setRejectedLeaves] = useState(0);

  const [recentRequests, setRecentRequests] = useState([]);

  const [chartData, setChartData] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [employeeCount, setEmployeeCount] = useState(0);
  const daysTaken = approvedLeaves;

  const employee =
    JSON.parse(localStorage.getItem("employee")) ||
    JSON.parse(localStorage.getItem("user"));

  const firstName = employee?.firstName || "User";

  const annualLeave = employee?.leaveBalance?.annual || 24;

  const daysRemaining = annualLeave - daysTaken;

  const today = new Date();

  const navigate = useNavigate();

  const formattedDate = today
    .toLocaleDateString("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();

  useEffect(() => {
    loadDashboard();
  }, []);
  const role = employee?.role;
  console.log("Role:", role);
  const loadDashboard = async () => {
    try {
      if (role?.toLowerCase() === "hr") {
        const response = await getHrDashboard();

        setPendingLeaves(response.data.pendingLeaves || 0);
        setApprovedLeaves(response.data.approvedLeaves || 0);
        setRejectedLeaves(response.data.rejectedLeaves || 0);
        setEmployeeCount(response.data.employeeCount || 0);
        // all employee requests
        setRecentRequests(response.data.recentRequests || []);

        // graph data for all employees
        setChartData(response.data.chartData || []);
      } else {
        const response = await getDashboardData(employee.email);

        setPendingLeaves(response.data.pendingLeaves);
        setApprovedLeaves(response.data.approvedLeaves);
        setRejectedLeaves(response.data.rejectedLeaves);
        setRecentRequests(response.data.recentRequests);

        const usageRes = await getLeaveUsage(employee.email);
        setChartData(usageRes.data);
      }

      const holidayRes = await getUpcomingHolidays();

      const upcoming = holidayRes.data.data.filter(
        (holiday) => new Date(holiday.holidayDate) >= new Date(),
      );

      setHolidays(upcoming.slice(0, 5));
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  const calculateDays = (fromDate, toDate) => {
    const start = new Date(fromDate);
    const end = new Date(toDate);

    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };
  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg,#4657F2 0%, #5262FF 100%)",
          // minHeight: "100px",
          position: "relative",
          overflow: "visible",
          padding: "38px 40px",
          color: "#fff",
        }}
      >
        {/* Decorative Circles */}

        <div
          style={{
            position: "absolute",
            right: "-100px",
            top: "-50px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }}
        />

        <div
          style={{
            position: "absolute",
            right: "180px",
            top: "30px",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Left */}

          <div>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.75)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {formattedDate}
            </p>

            <h1
              style={{
                margin: "10px 0 8px 0",
                fontSize: "24px",
                fontWeight: "500",
                color: "#fff",
                fontFamily: "'Playfair Display', Georgia, serif",
              }}
            >
              Hello👋, {firstName}
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: "15px",
                color: "rgba(255,255,255,0.9)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              You have{" "}
              <span
                style={{
                  color: "#22C55E",
                  fontWeight: "700",
                }}
              >
                {pendingLeaves} pending
              </span>{" "}
              leave requests awaiting review.
            </p>
          </div>

          {/* Right */}

          {role?.toLowerCase() === "hr" && (
            <div>
              <NotificationBell />
            </div>
          )}
        </div>
      </div>

      {/* Summary Cards */}

      <div
        style={{
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "18px",
        }}
      >
        <StatCard
          title={role?.toLowerCase() === "hr" ? "Employees" : "Annual Balance"}
          value={role?.toLowerCase() === "hr" ? employeeCount : annualLeave}
          subtitle={
            role?.toLowerCase() === "hr" ? "active employees" : "days remaining"
          }
          icon={<BeachAccessOutlinedIcon />}
          bg="#EEF4FF"
          iconColor="#2563EB"
        />

        <StatCard
          title="Pending Requests"
          value={pendingLeaves}
          subtitle="awaiting approval"
          icon={<AccessTimeOutlinedIcon />}
          bg="#FEF3C7"
          iconColor="#D97706"
        />

        <StatCard
          title="Approved"
          value={approvedLeaves}
          subtitle="this year"
          icon={<CheckCircleOutlineOutlinedIcon />}
          bg="#DCFCE7"
          iconColor="#16A34A"
        />

        <StatCard
          title="Rejected"
          value={rejectedLeaves}
          subtitle="this year"
          icon={<HighlightOffOutlinedIcon />}
          bg="#FEE2E2"
          iconColor="#DC2626"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            role?.toLowerCase() === "hr" ? "1fr 1fr" : "2fr 1fr",
          gap: "20px",
          padding: "0 24px 24px",
        }}
      >
        {/* Leave Usage */}
        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "24px",
            border: "1px solid #E2E8F0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "23px",
                  fontWeight: "400",
                }}
              >
                Leave Usage — 2026
              </h2>

              <p
                style={{
                  marginTop: "6px",
                  color: "#64748B",
                  fontSize: "14px",
                }}
              >
                Days taken per month
              </p>
            </div>

            {/* <div
              style={{
                // background: "#EEF2FF",
                color: "#4F46E5",
                padding: "8px 14px",
                borderRadius: "999px",
                fontWeight: "600",
                fontSize: "13px",
              }}
            >
              {approvedLeaves} days total
            </div> */}
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="days" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Holidays */}
        {role?.toLowerCase() === "hr" ? (
          <LeaveStatusChart
            approved={approvedLeaves}
            pending={pendingLeaves}
            rejected={rejectedLeaves}
          />
        ) : (
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "24px",
              border: "1px solid #E2E8F0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "23px",
                  fontWeight: "400",
                }}
              >
                Upcoming Holidays
              </h2>

              <span
                onClick={() => navigate("/calendar")}
                style={{
                  color: "#4F46E5",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#3730A3")}
                onMouseLeave={(e) => (e.target.style.color = "#4F46E5")}
              >
                View All →
              </span>
            </div>

            {holidays.length > 0 ? (
              holidays.map((holiday) => (
                <div
                  key={holiday._id}
                  style={{
                    padding: "14px 0",
                    borderBottom: "1px solid #E2E8F0",
                  }}
                >
                  <div
                    style={{
                      marginTop: "4px",
                      color: "#4F46E5",
                      fontSize: "15px",
                      fontWeight: "600",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {holiday.holidayType}
                  </div>
                  <div
                    style={{
                      fontWeight: "500",
                      color: "#0F172A",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                    }}
                  >
                    {holiday.holidayName}
                  </div>

                  <div
                    style={{
                      marginTop: "4px",
                      color: "#64748B",
                      fontSize: "14px",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {new Date(holiday.holidayDate).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              ))
            ) : (
              <p
                style={{
                  color: "#64748B",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                No upcoming holidays
              </p>
            )}
          </div>
        )}
      </div>
      {/* Recent Requests */}

      <div
        style={{
          margin: "0 24px 24px",
          background: "#fff",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid #E2E8F0",
        }}
      >
        <div
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "'DM Serif Display', serif",
              fontSize: "23px",
              fontWeight: "400",
              color: "#0F172A",
            }}
          >
            Recent Requests
          </h2>

          <span
            onClick={() =>
              role?.toLowerCase() === "hr"
                ? navigate("/leave-management")
                : navigate("/applyleave")
            }
            style={{
              color: "#4F46E5",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#3730A3")}
            onMouseLeave={(e) => (e.target.style.color = "#4F46E5")}
          >
            View All →
          </span>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#F8FAFC",
              }}
            >
              <th style={tableHead}>REFERENCE</th>
              <th style={tableHead}>LEAVE TYPE</th>
              <th style={tableHead}>FROM</th>
              <th style={tableHead}>TO</th>
              <th style={tableHead}>DAYS</th>
              <th style={tableHead}>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {recentRequests.length > 0 ? (
              recentRequests.map((leave, index) => (
                <tr key={leave._id}>
                  <td style={tableCellLink}>
                    LV-{String(index + 1).padStart(4, "0")}
                  </td>

                  <td style={tableCell}>{leave.leaveType}</td>

                  <td style={tableCell}>
                    {new Date(leave.fromDate).toLocaleDateString("en-GB")}
                  </td>

                  <td style={tableCell}>
                    {new Date(leave.toDate).toLocaleDateString("en-GB")}
                  </td>

                  <td style={tableCellDays}>
                    {calculateDays(leave.fromDate, leave.toDate)}
                  </td>

                  <td style={tableCell}>
                    <StatusBadge
                      text={leave.status}
                      bg={
                        leave.status === "Approved"
                          ? "#DCFCE7"
                          : leave.status === "Pending"
                            ? "#FEF3C7"
                            : "#FEE2E2"
                      }
                      color={
                        leave.status === "Approved"
                          ? "#16A34A"
                          : leave.status === "Pending"
                            ? "#D97706"
                            : "#DC2626"
                      }
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#64748B",
                  }}
                >
                  No leave requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon, bg, iconColor }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: "18px 20px",
        border: "1px solid #E5E7EB",
        minHeight: "100px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            color: "#64748B",
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "Inter, sans-serif",
          }}
        >
          {title}
        </p>

        <h2
          style={{
            margin: "8px 0 4px",
            color: "#0F172A",
            fontFamily: "Inter, sans-serif",
            fontWeight: "600",
            fontSize: "40px",
            lineHeight: "1",
            letterSpacing: "-1px",
          }}
        >
          {value}
        </h2>

        <p
          style={{
            margin: 0,
            color: "#64748B",
            fontSize: "14px",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {subtitle}
        </p>
      </div>

      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "14px",
          background: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: iconColor,
          fontSize: "22px",
          fontWeight: 600,
        }}
      >
        {icon}
      </div>
    </div>
  );
}

function StatusBadge({ text, bg, color }) {
  return (
    <span
      style={{
        background: bg,
        color: color,
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "13px",
        fontWeight: "600",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {text}
    </span>
  );
}
const tableHead = {
  textAlign: "left",
  padding: "16px 24px",
  fontSize: "12px",
  fontWeight: "600",
  letterSpacing: "1px",
  color: "#64748B",
  fontFamily: "Inter, sans-serif",
};

const tableCell = {
  padding: "18px 24px",
  borderTop: "1px solid #E2E8F0",
  color: "#475569",
  fontSize: "15px",
  fontFamily: "Inter, sans-serif",
};

const tableCellLink = {
  padding: "18px 24px",
  borderTop: "1px solid #E2E8F0",
  color: "#4F46E5",
  fontWeight: "600",
  fontSize: "14px",
  fontFamily: "Inter, sans-serif",
};

const tableCellDays = {
  padding: "18px 24px",
  borderTop: "1px solid #E2E8F0",
  color: "#0F172A",
  fontWeight: "700",
  fontSize: "15px",
  fontFamily: "Inter, sans-serif",
};

export default Dashboard;
