import React, { useState } from "react";

const CounText: React.FC = () => {
  // state lưu giá trị nhập
  const [text, setText] = useState("");

  // hàm tính số ký tự (kể cả khoảng trắng)
  const charCount = text.length;

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Component CounText</h2>
      <textarea
        placeholder="Nhập dữ liệu..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        cols={40}
        style={{
          padding: "10px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          outline: "none",
          resize: "none",
        }}
      />
      <p style={{ marginTop: "10px" }}>Số ký tự: {charCount}</p>
    </div>
  );
};

export default CounText;
