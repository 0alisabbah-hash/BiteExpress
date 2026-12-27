import React, { useEffect, useState } from "react";

const API = "http://localhost:5000/api/menu";

const ReadFromBackend = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then(setMenuItems)
      .catch(() => setError("Cannot reach the server. "));
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>BiteExpress Menu</h2>

      {error && <p style={{ color: "crimson", textAlign: "center" }}>{error}</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
          marginTop: "20px",
        }}
      >
        {menuItems.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
            }}
          >
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <strong>${item.price}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReadFromBackend;