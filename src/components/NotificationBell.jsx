import React, { useEffect, useState } from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Badge from "@mui/material/Badge";
import CloseIcon from "@mui/icons-material/Close";

import { getNotifications } from "../services/notificationService";

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await getNotifications();
      setNotifications(response.data || []);
    } catch (error) {
      console.log("Notification Error:", error);
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <Badge badgeContent={unreadCount} color="error">
        <NotificationsIcon
          style={{
            cursor: "pointer",
            fontSize: "28px",
          }}
          onClick={() => {
            setOpen(!open);
            setVisibleCount(5);
          }}
        />
      </Badge>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 40,
            width: "400px",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "12px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            zIndex: 9999,

            // Scroll only when more than 5 notifications exist
            maxHeight: notifications.length > 5 ? "500px" : "auto",
            overflowY: notifications.length > 5 ? "auto" : "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #eee",
              background: "#fff",
              position: "sticky",
              top: 0,
              zIndex: 1,
            }}
          >
            <span
              style={{
                fontWeight: "600",
                fontSize: "16px",
                color: "#000",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Notifications
            </span>

            <CloseIcon
              onClick={() => setOpen(false)}
              style={{
                cursor: "pointer",
                color: "#666",
              }}
            />
          </div>

          {/* Notification List */}
          {notifications.length > 0 ? (
            notifications.slice(0, visibleCount).map((notification) => (
              <div
                key={notification._id}
                style={{
                  padding: "14px",
                  borderBottom: "1px solid #eee",
                  background: notification.isRead ? "#fff" : "#F8FAFF",
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    color: "#111827",
                    fontSize: "15px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {notification.title}
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    color: "#64748B",
                    marginTop: "6px",
                    lineHeight: "20px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {notification.message}
                </div>

                {/* Notification Date */}
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "12px",
                    color: "#94A3B8",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {notification.createdAt
                    ? new Date(notification.createdAt)
                        .toLocaleDateString("en-GB")
                        .replace(/\//g, "-")
                    : ""}
                </div>
              </div>
            ))
          ) : (
            <div
              style={{
                padding: "20px",
                textAlign: "center",
                color: "#64748B",
                fontFamily: "Inter, sans-serif",
              }}
            >
              No notifications available
            </div>
          )}

          {/* Footer */}
          {notifications.length > 5 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "50px",
                padding: "14px",
                borderTop: "1px solid #eee",
                background: "#fff",
                position: "sticky",
                bottom: 0,
              }}
            >
              {visibleCount < notifications.length && (
                <span
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + 5, notifications.length),
                    )
                  }
                  style={{
                    color: "#4F46E5",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "14px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  View More
                </span>
              )}

              {visibleCount > 5 && (
                <span
                  onClick={() =>
                    setVisibleCount((prev) => Math.max(prev - 5, 5))
                  }
                  style={{
                    color: "#4F46E5",
                    cursor: "pointer",
                    fontWeight: "600",
                    fontSize: "14px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  View Less
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
