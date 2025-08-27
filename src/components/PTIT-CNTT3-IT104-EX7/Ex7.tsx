import React, { useState } from "react";

const Select: React.FC = () => {
  const [city, setCity] = useState(""); // state lưu thành phố đã chọn

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Component Select</h2>
      <label htmlFor="city">Thành phố: </label>
      <select
        id="city"
        value={city}
        onChange={handleChange}
        style={{
          padding: "8px",
          fontSize: "16px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          outline: "none",
        }}
      >
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>

      {city && <p style={{ marginTop: "10px" }}>Thành phố: {city}</p>}
    </div>
  );
};

export default Select;
