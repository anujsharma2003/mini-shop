import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const categories = useSelector((state) => state.products.categories);
  const navigate = useNavigate();

  const handleCategory = (category) => {
    navigate(`/category/${category}`);
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px 20px", borderBottom: "1px solid gray" }}>
      {categories.map((category) => (
        <span
          key={category}
          style={{ cursor: "pointer" }}
          onClick={() => handleCategory(category)}
        >
          {category}
        </span>
      ))}
    </div>
  );
};

export default Navbar;
