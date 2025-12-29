const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages === 0) return null; // hide if no items

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div style={styles.pagination}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={styles.btn}
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            ...styles.btn,
            fontWeight: currentPage === page ? "700" : "400",
            backgroundColor: currentPage === page ? "#2563eb" : "#fff",
            color: currentPage === page ? "#fff" : "#000"
          }}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={styles.btn}
      >
        Next
      </button>
    </div>
  );
};

const styles = {
  pagination: {
    marginTop: "20px",
    display: "flex",
    gap: "6px",
    justifyContent: "center",
    alignItems: "center"
  },
  btn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    cursor: "pointer",
    backgroundColor: "#fff"
  }
};

export default Pagination;
