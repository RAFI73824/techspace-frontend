import React from "react";
import { useParams } from "react-router-dom";

function CategoryPage() {
  const { name } = useParams();

  return (
    <div style={{ padding: "40px" }}>
      <h1>Category: {name}</h1>
      <p>Videos and PDFs will be added here</p>
    </div>
  );
}

export default CategoryPage;