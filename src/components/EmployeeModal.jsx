import EmployeeForm from "./EmployeeForm";

function EmployeeModal({ open, onClose, refreshEmployees }) {
  if (!open) return null;

  return (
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
          width: "760px",
          background: "#fff",
          borderRadius: "28px",
          overflow: "hidden",
          boxShadow: "0 30px 60px rgba(0,0,0,.25)",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg,#4f46e5 0%,#3b82f6 100%)",
            padding: "28px 32px",
            position: "relative",
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              right: "24px",
              top: "20px",
              border: "none",
              background: "transparent",
              color: "#fff",
              fontSize: "32px",
              cursor: "pointer",
            }}
          >
            ×
          </button>

          <h2
            style={{
              margin: 0,
              color: "#fff",
              fontSize: "26px",
              fontFamily: "'DM Serif Display', serif",
            }}
          >
            Create Employee
          </h2>

          <p
            style={{
              color: "#dbeafe",
              marginTop: "6px",
              fontSize: "14px",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Add a new employee to the organization
          </p>
        </div>

        <EmployeeForm onClose={onClose} refreshEmployees={refreshEmployees} />
      </div>
    </div>
  );
}

export default EmployeeModal;
