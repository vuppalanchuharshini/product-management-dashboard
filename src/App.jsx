import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import productsData from "./data/products";
import ProductListPage from "./pages/ProductListPage";
import ProductFormPage from "./pages/ProductFormPage";

function App() {
  const [products, setProducts] = useState(productsData);
  const [view, setView] = useState("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5; // Change this as needed

  // Filtered products based on search
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Reset page to 1 whenever searchTerm changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Slice products for current page
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleAddOrUpdate = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        { ...product, id: Date.now(), isActive: true }
      ]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Management Dashboard</h1>

      <Routes>
        <Route
          path="/"
          element={
            <ProductListPage
              products={paginatedProducts} // only show current page items
              view={view}
              setView={setView}
              setSearchTerm={setSearchTerm}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              totalPages={totalPages}
            />
          }
        />

        <Route
          path="/add-product"
          element={
            <ProductFormPage
              products={products}
              onSubmit={handleAddOrUpdate}
            />
          }
        />

        <Route
          path="/edit-product/:id"
          element={
            <ProductFormPage
              products={products}
              onSubmit={handleAddOrUpdate}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
