import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Scrollable Content */}
      <main
        style={{
          flex: 1,
          height: "100vh",
          overflowY: "auto",
          overflowX: "hidden",
          // background: "#F8FAFC",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
