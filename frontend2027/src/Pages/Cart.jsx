import { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/Cart.css";

const API = "https://biteexpress-production.up.railway.app/api";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [menu, setMenu] = useState([]);

  const loadCart = async () => {
    try {
      const res = await axios.get(API + "/cart");
      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadMenu = async () => {
    try {
      const res = await axios.get(API + "/menu");
      setMenu(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCart();
    loadMenu();
  }, []);

  const removeItem = async (id) => {
    try {
      await axios.delete(API + "/cart/" + id);
      await loadCart();
    } catch (err) {
      console.log(err);
    }
  };

  const items = cart.map((row) => {
    let dish = {};
    for (const m of menu) {
      if (m.id === row.menu_item_id) dish = m;
    }
    return { id: row.id, name: dish.name, price: dish.price };
  });

  let total = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].price) total = total + items[i].price;
  }

  return (
    <div className="cartPage">
      <h2>Your Cart</h2>
      {items.length === 0 && <p>Your cart is empty.</p>}
      {items.map((item) => (
        <div className="cartItem" key={item.id}>
          <p>{item.name}</p>
          <p>${item.price}</p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;
