import { useEffect, useState } from "react";

const initialState = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: ""
};

const ProductForm = ({ onSubmit, editingProduct, onCancel }) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct);
    } else {
      setFormData(initialState);
    }
  }, [editingProduct]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.price) newErrors.price = "Price is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  // Unified input style for all inputs and textarea
  const inputStyle = (field) => ({
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: errors[field] ? "1px solid #ef4444" : "1px solid #d1d5db",
    boxSizing: "border-box",
    marginLeft: 0,
    marginRight: 0
  });

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Name */}
      <div>
        <input
          type="text"
          placeholder="Name *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={inputStyle("name")}
        />
        {errors.name && (
          <div style={{ color: "#ef4444", fontSize: "12px" }}>{errors.name}</div>
        )}
      </div>

      {/* Price */}
      <div>
        <input
          type="number"
          placeholder="Price *"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          style={inputStyle("price")}
        />
        {errors.price && (
          <div style={{ color: "#ef4444", fontSize: "12px" }}>{errors.price}</div>
        )}
      </div>

      {/* Category */}
      <div>
        <input
          type="text"
          placeholder="Category *"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          style={inputStyle("category")}
        />
        {errors.category && (
          <div style={{ color: "#ef4444", fontSize: "12px" }}>{errors.category}</div>
        )}
      </div>

      {/* Stock */}
      <div>
        <input
          type="number"
          placeholder="Stock"
          value={formData.stock}
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          style={inputStyle()}
        />
      </div>

      {/* Description */}
      <div>
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          style={{ ...inputStyle(), height: "80px" }}
        />
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          type="submit"
          style={{
            padding: "10px 16px",
            backgroundColor: editingProduct ? "#f97316" : "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          {editingProduct ? "Update Product" : "Add Product"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          style={{
            padding: "10px 16px",
            backgroundColor: "#ef4444",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
