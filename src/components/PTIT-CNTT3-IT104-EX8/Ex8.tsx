import React, { useState } from "react";

const Checkbox: React.FC = () => {
  const [hobbies, setHobbies] = useState<string[]>([]); // mảng lưu sở thích

  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (event.target.checked) {
      setHobbies([...hobbies, value]);
    } else {
      setHobbies(hobbies.filter((hobby) => hobby !== value));
    }
  };

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Component Checkbox</h2>
      <p>Sở thích: [{hobbies.join(", ")}]</p>
      {options.map((item, index) => (
        <div key={index}>
          <label>
            <input
              type="checkbox"
              value={item}
              checked={hobbies.includes(item)}
              onChange={handleChange}
            />
            {item}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Checkbox;
