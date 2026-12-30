import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import Contact from "./Pages/Contact";
import ManageMenu from "./Pages/ManageMenu";
import About from "./Pages/About";
import OrderTracker from "./Pages/OrderTracker";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import axios from "axios";
import Cart from "./Pages/Cart";

const App = () => {
  const addToCart = async (item) => {
    try {
      await axios.post(
        "https://biteexpress-production.up.railway.app/api/cart",
        { menu_item_id: item.id },
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tracker" element={<OrderTracker />} />
        <Route path="/manage" element={<ManageMenu />} />
      </Routes>
      <Footer />
    </Router>
  );
};
export default App;
