import React, { useState } from "react";

const Toggle: React.FC = () => {
  // state lưu trạng thái ẩn/hiện
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <button onClick={toggleVisibility}>
        {isVisible ? "Ẩn" : "Hiện"}
      </button>

      {isVisible && <h2>Tiêu đề văn bản</h2>}
    </div>
  );
};

export default Toggle;
