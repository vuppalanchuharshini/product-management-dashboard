import { useNavigate } from "react-router-dom";
import ViewToggle from "../components/ViewToggle";
import ProductTable from "../components/ProductTable";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

const ProductListPage = ({
  products,
  view,
  setView,
  setSearchTerm,
  currentPage,
  setCurrentPage,
  totalPages
}) => {
  const navigate = useNavigate();

  return (
    <>
      {/* Toolbar */}
      <div style={styles.toolbar}>
        <button
          onClick={() => navigate("/add-product")}
          style={styles.addBtn}
        >
          + Add Product
        </button>

        <SearchBar onSearch={setSearchTerm} />
      </div>

      <ViewToggle view={view} setView={setView} />

      {view === "list" ? (
        <ProductTable
          products={products}
          onEdit={(product) =>
            navigate(`/edit-product/${product.id}`)
          }
        />
      ) : (
        <ProductGrid products={products} />
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};

const styles = {
  toolbar: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "20px"
  },
  addBtn: {
    padding: "10px 16px",
    backgroundColor: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default ProductListPage;
