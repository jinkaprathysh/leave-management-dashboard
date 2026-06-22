import ProfileForm from "./ProfileForm";

function ProfileModal({ setOpen, setProfile }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "800px",
          maxHeight: "90vh",
          overflow: "hidden",
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <ProfileForm setProfile={setProfile} setOpen={setOpen} />
      </div>
    </div>
  );
}

export default ProfileModal;
