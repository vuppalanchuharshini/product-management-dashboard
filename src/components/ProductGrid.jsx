import { useNavigate } from "react-router-dom";

const ProductGrid = ({ products }) => {
  const navigate = useNavigate();

  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <h3 style={styles.name}>{product.name}</h3>

          <p><strong>Price:</strong> ₹{product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Stock:</strong> {product.stock}</p>

          <span
            style={{
              ...styles.status,
              backgroundColor: product.isActive ? "#dcfce7" : "#fee2e2",
              color: product.isActive ? "#166534" : "#991b1b"
            }}
          >
            {product.isActive ? "Active" : "Inactive"}
          </span>

          <button
            style={styles.editBtn}
            onClick={() => navigate(`/edit-product/${product.id}`)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    backgroundColor: "#fff",
    padding: "16px",
    borderRadius: "10px",
    boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  name: {
    marginBottom: "6px"
  },
  status: {
    alignSelf: "flex-start",
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "600"
  },
  editBtn: {
    marginTop: "10px",
    padding: "8px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default ProductGrid;
