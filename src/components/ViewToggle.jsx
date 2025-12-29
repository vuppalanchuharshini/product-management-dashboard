const ViewToggle = ({ view, setView }) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <button
        onClick={() => setView("list")}
        disabled={view === "list"}
        style={{
          padding: "8px 14px",
          backgroundColor: view === "list" ? "#2563eb" : "#e5e7eb",
          color: view === "list" ? "#ffffff" : "#000000",
          border: "none",
          borderRadius: "4px",
          cursor: view === "list" ? "default" : "pointer"
        }}
      >
        List View
      </button>

      <button
        onClick={() => setView("grid")}
        disabled={view === "grid"}
        style={{
          padding: "8px 14px",
          marginLeft: "10px",
          backgroundColor: view === "grid" ? "#2563eb" : "#e5e7eb",
          color: view === "grid" ? "#ffffff" : "#000000",
          border: "none",
          borderRadius: "4px",
          cursor: view === "grid" ? "default" : "pointer"
        }}
      >
        Grid View
      </button>
    </div>
  );
};

export default ViewToggle;
