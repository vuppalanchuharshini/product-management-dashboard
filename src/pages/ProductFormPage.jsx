import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";

const ProductFormPage = ({ products, onSubmit }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const editingProduct = id
    ? products.find((p) => p.id === Number(id))
    : null;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>
          <button onClick={() => navigate("/")} style={styles.closeBtn}>
            ✕
          </button>
        </div>

        {/* Form Card */}
        <div style={styles.card}>
          <ProductForm
            editingProduct={editingProduct}
            onSubmit={(product) => {
              onSubmit(product);
              navigate("/");
            }}
            onCancel={() => navigate("/")}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    display: "flex",
    justifyContent: "center",
    paddingTop: "40px"
  },
  container: {
    width: "100%",
    maxWidth: "520px"
  },
  card: {
    backgroundColor: "#fff",
    padding: "24px",
    borderRadius: "10px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px"
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    fontSize: "20px",
    cursor: "pointer"
  }
};

export default ProductFormPage;
