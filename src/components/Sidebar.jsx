import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

function Sidebar() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("employee")) ||
    JSON.parse(localStorage.getItem("user"));

  const role = user?.role;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const menuStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "14px",

    height: "48px",

    padding: "0 12px",

    borderRadius: "18px",

    marginBottom: "8px",

    textDecoration: "none",

    fontFamily: "Inter, sans-serif",

    fontSize: "15px",

    fontWeight: isActive ? "600" : "500",

    color: isActive ? "#4F46E5" : "#64748B",

    background: isActive ? "#EEF2FF" : "transparent",

    transition: "all .2s ease",

    position: "relative",
  });

  return (
    <>
      <div
        style={{
          width: "245px",
          minHeight: "100vh",
          background: "#ffffff",
          borderRight: "1px solid #e5e7eb",
          fontFamily: "Inter, sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Profile Section */}

        <div
          style={{
            padding: "22px",
            borderBottom: "1px solid #eef2f7",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#eef2ff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#4f46e5",
              fontWeight: "700",
              fontSize: "18px",
            }}
          >
            {user?.firstName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>
            <div
              style={{
                fontSize: "15px",
                fontWeight: "600",
                color: "#111827",
              }}
            >
              {user?.firstName || ""} {user?.lastName || ""}
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#6b7280",
              }}
            >
              {role === "HR" ? "HR Manager" : "Employee"}
            </div>
          </div>
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: "0 16px",
            margin: 5,
          }}
        >
          <li>
            <NavLink to="/dashboard" style={menuStyle}>
              {({ isActive }) => (
                <>
                  <SpaceDashboardOutlinedIcon
                    sx={{
                      fontSize: 20,
                      color: "inherit",
                    }}
                  />

                  <span style={{ flex: 1 }}>Dashboard</span>

                  {isActive && (
                    <ChevronRightIcon
                      sx={{
                        fontSize: 18,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          </li>

          {role === "HR" && (
            <>
              <li>
                <NavLink to="/employee-management" style={menuStyle}>
                  {({ isActive }) => (
                    <>
                      <GroupsOutlinedIcon
                        sx={{
                          fontSize: 20,
                          color: "inherit",
                        }}
                      />

                      <span style={{ flex: 1 }}>Employees</span>

                      {isActive && <ChevronRightIcon sx={{ fontSize: 18 }} />}
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/leave-management" style={menuStyle}>
                  {({ isActive }) => (
                    <>
                      <FactCheckOutlinedIcon
                        sx={{
                          fontSize: 20,
                          color: "inherit",
                        }}
                      />

                      <span style={{ flex: 1 }}>Leave Management</span>

                      {isActive && <ChevronRightIcon sx={{ fontSize: 18 }} />}
                    </>
                  )}
                </NavLink>
              </li>
            </>
          )}

          <li>
            <NavLink to="/calendar" style={menuStyle}>
              {({ isActive }) => (
                <>
                  <EventAvailableOutlinedIcon
                    sx={{
                      fontSize: 20,
                      color: "inherit",
                    }}
                  />

                  <span style={{ flex: 1 }}>Calendar</span>

                  {isActive && <ChevronRightIcon sx={{ fontSize: 18 }} />}
                </>
              )}
            </NavLink>
          </li>

          {role === "EMPLOYEE" && (
            <li>
              <NavLink to="/applyleave" style={menuStyle}>
                {({ isActive }) => (
                  <>
                    <EventNoteIcon />
                    <span style={{ flex: 1 }}>My Leaves</span>
                    {isActive && <ChevronRightIcon sx={{ fontSize: 18 }} />}
                  </>
                )}
              </NavLink>
            </li>
          )}

          <li>
            <NavLink to="/profile" style={menuStyle}>
              {({ isActive }) => (
                <>
                  <PersonOutlineOutlinedIcon
                    sx={{
                      fontSize: 20,
                      color: "inherit",
                    }}
                  />

                  <span style={{ flex: 1 }}>Profile</span>

                  {isActive && <ChevronRightIcon sx={{ fontSize: 18 }} />}
                </>
              )}
            </NavLink>
          </li>

          <li>
            <div
              onClick={() => setShowLogoutModal(true)}
              style={{
                ...menuStyle({ isActive: false }),
                cursor: "pointer",
              }}
            >
              <LogoutIcon />
              Logout
            </div>
          </li>
        </ul>
      </div>

      {/* Logout Modal */}

      {showLogoutModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,23,42,.55)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: "420px",
              background: "#fff",
              borderRadius: "24px",
              padding: "30px",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <h2
              style={{
                marginTop: 0,
                color: "#111827",
                fontSize: "24px",
              }}
            >
              Logout
            </h2>

            <p
              style={{
                color: "#64748b",
                marginBottom: "25px",
              }}
            >
              Are you sure you want to logout?
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  padding: "12px 24px",
                  borderRadius: "14px",
                  border: "1px solid #dbeafe",
                  background: "#eef2ff",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                style={{
                  padding: "12px 24px",
                  borderRadius: "14px",
                  border: "none",
                  background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
