import React from "react";
import { categories } from "../data";

export default function Categories() {
  return (
    <div className="section">
      <h2>Top Categories</h2>

      <div className="categories-container">
        {categories.map(cat => (
          <div className="category-box" key={cat.id}>
            <img src={cat.image} alt={cat.name} className="category-img" />
            <span>{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
