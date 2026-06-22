import NotificationBell from "./NotificationBell";

function WelcomeBanner({ name, pendingLeaves, isHr = false }) {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      style={{
        background: "linear-gradient(135deg,#4657F2 0%, #5262FF 100%)",
        padding: "35px 40px",
        borderRadius: "0 0 20px 20px",
        color: "#fff",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div>
          <p>{formattedDate}</p>

          <h1>Good Morning, {name}</h1>

          <p>
            {isHr
              ? `${pendingLeaves} leave requests awaiting approval`
              : `${pendingLeaves} pending leave requests`}
          </p>
        </div>

        <NotificationBell />
      </div>
    </div>
  );
}

export default WelcomeBanner;
