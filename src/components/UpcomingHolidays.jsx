function UpcomingHolidays({ holidays = [] }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "20px",
        padding: "24px",
      }}
    >
      <h2>Upcoming Holidays</h2>

      {holidays.length ? (
        holidays.map((holiday) => (
          <div
            key={holiday._id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #E2E8F0",
            }}
          >
            <strong>{holiday.holidayName}</strong>

            <p>{new Date(holiday.holidayDate).toLocaleDateString()}</p>
          </div>
        ))
      ) : (
        <p>No upcoming holidays</p>
      )}
    </div>
  );
}

export default UpcomingHolidays;
