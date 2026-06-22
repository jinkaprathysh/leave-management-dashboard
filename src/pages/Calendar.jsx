import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import HolidayModal from "../components/HolidayModal";

import { createHoliday, getHolidays } from "../services/holidayService";

import { getLeaves } from "../services/leaveService";

function Calendar() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  const storedUser = localStorage.getItem("user");

  let user = null;

  try {
    if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.log("Invalid user data");
  }

  const isHR = user?.role === "HR";

  useEffect(() => {
    fetchCalendarData();
  }, []);

  const fetchCalendarData = async () => {
    try {
      const holidayResponse = await getHolidays();
      const leaveResponse = await getLeaves();

      const holidayEvents = holidayResponse.data.map((holiday) => ({
        title: holiday.holidayName,
        date: holiday.holidayDate,
        display: "block",
        backgroundColor: "transparent",
        borderColor: "transparent",
        extendedProps: {
          type: "holiday",
          holidayName: holiday.holidayName,
          holidayType: holiday.holidayType,
        },
      }));

      const leaveEvents = leaveResponse.data.map((leave) => ({
        title: leave.leaveType,

        start: leave.fromDate,

        end: leave.toDate,
        display: "block",
        backgroundColor: "transparent",
        borderColor: "transparent",
        extendedProps: {
          type: "leave",
          leaveType: leave.leaveType,
          employeeName: leave.employeeName,
          status: leave.status,
        },
      }));

      setEvents([...holidayEvents, ...leaveEvents]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDateClick = (info) => {
    if (!isHR) return;

    setSelectedDate(info.dateStr);
    setShowModal(true);
  };

  const handleSaveHoliday = async (holidayData) => {
    try {
      await createHoliday({
        holidayName: holidayData.title,
        holidayDate: holidayData.date,
        holidayType: holidayData.holidayType,
        description: holidayData.description,
      });

      await fetchCalendarData();

      setShowModal(false);
    } catch (error) {
      console.log(error);
    }
  };

  const renderEventContent = (eventInfo) => {
    const props = eventInfo.event.extendedProps;

    if (props.type === "holiday") {
      return (
        <div
          style={{
            width: "100%",
            background: "#EEF2FF",
            color: "#4361EE",
            borderRadius: "999px",
            padding: "6px 15px",
            fontSize: "12px",
            fontWeight: "500",
            fontFamily: "Inter, sans-serif",
            border: "none",
            outline: "none",
            boxShadow: "none",
          }}
        >
          {props.holidayName}
        </div>
      );
    }

    let background = "#4361ee";

    if (props.status === "Pending") {
      background = "#f59e0b";
    }

    if (props.leaveType?.toLowerCase().includes("personal")) {
      background = "#8b5cf6";
    }

    return (
      <div
        style={{
          background,
          color: "#fff",
          borderRadius: "999px",
          padding: "6px 12px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          overflow: "hidden",
          width: "100%",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div
          style={{
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "9px",
            fontWeight: "700",
            flexShrink: 0,
          }}
        >
          {props.employeeName?.charAt(0)?.toUpperCase()}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontWeight: "700",

              lineHeight: 1,
            }}
          >
            {props.employeeName}
          </span>

          <span
            style={{
              fontSize: "9px",
              opacity: 0.9,
              lineHeight: 1,
            }}
          >
            {props.leaveType}
          </span>
        </div>
      </div>
    );
  };
  return (
    <>
      <div
        style={{
          // background: "#f5f7ff",
          height: "calc(100vh - 70px)", // header height
          width: "100%",
          padding: "20px",
          boxSizing: "border-box",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            flexShrink: 0,
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "26px",
                fontWeight: "400",
                color: "#0f172a",
                margin: 0,
                lineHeight: "1",
              }}
            >
              Leave Calendar
            </h1>

            <p
              style={{
                marginTop: "10px",
                color: "#64748b",
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
              }}
            >
              Your approved and pending leave days at a glance
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "22px",
              alignItems: "center",
              fontSize: "14px",
              color: "#64748b",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "4px",
                  background: "#4361ee",
                }}
              />
              Approved
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "4px",
                  background: "#f59e0b",
                }}
              />
              Pending
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "4px",
                  background: "#8b5cf6",
                }}
              />
              Personal
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "4px",
                  background: "#eef2ff",
                  border: "1px solid #c7d2fe",
                }}
              />
              Holiday
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div
          style={{
            flex: 1,
            background: "#fff",
            // borderRadius: "20px",
            overflow: "hidden",
            // boxShadow: "0 2px 10px rgba(0,0,0,.05)",
          }}
        >
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            editable={false}
            selectable={isHR}
            dateClick={handleDateClick}
            events={events}
            eventContent={renderEventContent}
            dayMaxEvents={4}
            fixedWeekCount={false}
            height="100%"
            // width="80%"
            headerToolbar={{
              left: "prev",
              center: "title",
              right: "next",
            }}
          />
        </div>
      </div>

      {showModal && (
        <HolidayModal
          selectedDate={selectedDate}
          onClose={() => setShowModal(false)}
          onSave={handleSaveHoliday}
        />
      )}
    </>
  );
}

export default Calendar;
