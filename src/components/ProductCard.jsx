const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        borderRadius: "6px"
      }}
    >
      <h3>{product.name}</h3>
      <p><b>Price:</b> ₹{product.price}</p>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Stock:</b> {product.stock}</p>
      <p><b>Status:</b> {product.isActive ? "Active" : "Inactive"}</p>
    </div>
  );
};

export default ProductCard;
