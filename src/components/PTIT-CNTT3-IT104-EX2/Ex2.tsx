import React, { useState } from "react";

const Ex2: React.FC = () => {
  // Tạo state là một đối tượng product
  const [product, setProduct] = useState({
    id: 1,
    name: "iPhone 15 Pro",
    price: 29990000,
    quantity: 5
  });

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Thông tin sản phẩm</h2>
      <p><strong>Tên sản phẩm:</strong> {product.name}</p>
    </div>
  );
};

export default Ex2;
