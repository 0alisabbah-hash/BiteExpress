import React, { useEffect, useState } from "react";
import MenuItems from "../Components/MenuItems";
import "../Styles/Menu.css";
import burger from "../Assets/Cheeseburger.jpg";
import pizza from "../Assets/Pepperoni-Pizza.jpg";
import wings from "../Assets/chickenwings.jpg";
import salad from '../Assets/salad.jpg';

const API = "https://biteexpress-production.up.railway.app/api/menu";

const imageMap = {
  burger,
  pizza,
  wings,
  salad,
};

const Menu = ({ addToCart }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((res) => res.json())
      .then(setMenuItems)
      .catch(() => setError("Cannot reach the server. Please try again?"));
  }, []);

  return (
    <div className="menuPage">
      <h2>Our Menu</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <div className="menuList">
        {menuItems.map((item) => (
          <MenuItems
            key={item.id}
            name={item.name}
            price={item.price}
            img={imageMap[item.img] || item.img}
            description={item.description}
            onAdd={() => addToCart(item)}
          />
        ))}
      </div>
    </div>
  );
};

export default Menu;
