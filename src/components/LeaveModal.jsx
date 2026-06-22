import LeaveForm from "./LeaveForm";

function LeaveModal({ setOpen, fetchLeaves, selectedLeave }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15,23,42,.55)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: "720px",
          background: "#fff",
          borderRadius: "22px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,.25)",
        }}
      >
        <LeaveForm
          setOpen={setOpen}
          fetchLeaves={fetchLeaves}
          selectedLeave={selectedLeave}
        />
      </div>
    </div>
  );
}

export default LeaveModal;
