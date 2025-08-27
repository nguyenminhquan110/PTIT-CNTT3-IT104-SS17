import React, { useState } from "react";

const ChangeColor: React.FC = () => {
  // state lưu màu chữ
  const [color, setColor] = useState("black");

  // hàm đổi màu
  const changeTextColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2 style={{ color: color }}>Tiêu đề văn bản</h2>
      <button onClick={changeTextColor}>Thay đổi màu</button>
    </div>
  );
};

export default ChangeColor;
