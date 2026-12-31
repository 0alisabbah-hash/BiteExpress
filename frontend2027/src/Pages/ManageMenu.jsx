import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Styles/ManageMenu.css";

const API = "https://biteexpress-production.up.railway.app/api/menu";
const EMPTY = { name: "", price: "", img: "", description: "" };

const ManageMenu = () => {
  const [items, setItems] = useState([]);
  const [itemform, setItemForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);

  const loadItems = async () => {
    try {
      const res = await axios.get(API);
      setItems(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load items.");
      console.log(err);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleChange = (e) => {
    setItemForm({ ...itemform, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editId === null) {
        await axios.post(API, itemform);
      } else {
        await axios.put(`${API}/${editId}`, itemform);
      }

      setItemForm(EMPTY);
      setEditId(null);
      setShowForm(false);
      await loadItems();
    } catch (err) {
      setError(
        err.response?.data?.error ||
          (editId === null ? "Insert failed." : "Update failed."),
      );
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await axios.delete(`${API}/${id}`);
      await loadItems();
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Failed to delete. Remove this dish from the cart first.",
      );
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setItemForm({
      name: item.name,
      price: item.price,
      img: item.img,
      description: item.description,
    });
    setError("");
    setShowForm(true);
  };

  const toggleForm = () => {
    if (showForm) {
      setEditId(null);
      setItemForm(EMPTY);
    }
    setShowForm(!showForm);
  };

  return (
    <div className="manage">
      <div className="manage-table">
        <h1>Manage Menu</h1>
        {error && <p style={{ color: "crimson" }}>{error}</p>}

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Image</th>
              <th>Description</th>
              <th>Action</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>{item.img}</td>
                <td>{item.description}</td>
                <td>
                  <button className="update" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="delete"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "24px" }}>
        <button onClick={toggleForm}>
          {showForm ? "Cancel" : "Add A new Item"}
        </button>

        {showForm && (
          <form className="item-form" onSubmit={handleSubmit}>
            <input
              name="name"
              value={itemform.name}
              placeholder="Name"
              onChange={handleChange}
              required
            />
            <input
              name="price"
              type="number"
              step="0.01"
              value={itemform.price}
              placeholder="Price"
              onChange={handleChange}
              required
            />
            <select
              name="img"
              value={itemform.img}
              onChange={handleChange}
              required
            >
              <option value="">-- Select an image --</option>
              <option value="burger">burger</option>
              <option value="pizza">pizza</option>
              <option value="wings">wings</option>
              <option value="salad">salad</option>
            </select>
            <input
              name="description"
              value={itemform.description}
              placeholder="Description"
              onChange={handleChange}
              required
            />
            <button type="submit">
              {editId === null ? "Save Item" : "Update Item"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ManageMenu;
