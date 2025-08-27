import React, { useState } from "react";

const Ex1: React.FC = () => {
  const [name, setName] = useState("Nguyễn Minh Quân");

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <p>Họ và tên : <strong>{name}</strong></p>
    </div>
  );
};

export default Ex1;
