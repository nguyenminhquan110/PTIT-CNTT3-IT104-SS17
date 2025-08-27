import React, { useState } from "react";

const Form: React.FC = () => {
  const [title, setTitle] = useState("");

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          padding: "8px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          outline: "none",
        }}
      />
      <p style={{ marginTop: "20px" }}>
        {title ? title : "Đang nhập tiêu đề"}
      </p>
    </div>
  );
};

export default Form;
