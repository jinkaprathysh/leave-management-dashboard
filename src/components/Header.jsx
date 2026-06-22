import React from "react";
import NotificationBell from "./NotificationBell";

function Header() {
  const employee =
    JSON.parse(localStorage.getItem("employee")) ||
    JSON.parse(localStorage.getItem("user"));

  const firstName = employee?.firstName || "User";

  const currentHour = new Date().getHours();

  let greeting = "Good Evening";

  if (currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour < 17) {
    greeting = "Good Afternoon";
  }

  return (
    <div
      style={{
        height: "80px",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "700",
          }}
        >
          {greeting}, {firstName}
        </h2>

        <p
          style={{
            margin: "4px 0 0",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          Welcome to Leave Management System
        </p>
      </div>

      <NotificationBell />
    </div>
  );
}

export default Header;
