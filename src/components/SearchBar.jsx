import { useEffect, useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500); // ✅ 500ms debounce

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by product name..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{
        padding: "8px",
        width: "300px",
        marginBottom: "16px",
        marginRight: "16px"
      }}
    />
  );
};

export default SearchBar;
