import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json("Default API , Server is Running");
});

const db = mysql.createConnection({
  host: process.env.MYSQLHOST || "localhost",
  port: process.env.MYSQLPORT || 3306,
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD || "",
  database: process.env.MYSQLDATABASE || "biteexpress",
  decimalNumbers: true,
});

db.connect((err) => {
  if (err) {
    console.log("Database connection error:", err);
  } else {
    console.log("Connected to the database!");
  }
});

app.get("/api/menu", (req, res) => {
  const q = "SELECT * FROM menu_items";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.post("/api/menu", (req, res) => {
  const { name, price, img, description } = req.body;
  if (!name || !price || !img || !description) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const q =
    "INSERT INTO menu_items (name, price, img, description) VALUES (?,?,?,?)";
  db.query(q, [name, price, img, description], (err, data) => {
    if (err)
      return res.status(500).json({ error: err.sqlMessage || "Insert failed" });
    return res.json(data);
  });
});

app.delete("/api/menu/:id", (req, res) => {
  const { id } = req.params;
  const q = "DELETE FROM menu_items WHERE id = ?";
  db.query(q, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Item is  not found" });
    }
    return res.json({ message: "Item is deleted" });
  });
});

app.put("/api/menu/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, img, description } = req.body;
  if (!name || !price || !img || !description) {
    return res.status(400).json({ error: "All fields are required " });
  }

  const q =
    "UPDATE menu_items SET name = ?, price = ?, img = ?, description = ? WHERE id = ?";
  db.query(q, [name, price, img, description, id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Item is not found" });
    }
    return res.json({ message: "Item Updated " });
  });
});

app.get("/api/cart", (req, res) => {
  const q = "SELECT * FROM cart_items";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.post("/api/cart", (req, res) => {
  const { menu_item_id } = req.body;
  if (!menu_item_id) {
    return res.status(400).json({ error: "menu_item_id is required" });
  }

  const q = "INSERT INTO cart_items (menu_item_id) VALUES (?)";
  db.query(q, [menu_item_id], (err, data) => {
    if (err)
      return res.status(500).json({ error: err.sqlMessage || "Insert failed" });
    return res.json(data);
  });
});

app.delete("/api/cart/:id", (req, res) => {
  const { id } = req.params;
  const q = "DELETE FROM cart_items WHERE id = ?";
  db.query(q, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Item not found" });
    }
    return res.json({ message: "Item removed" });
  });
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Connected to backend.");
});
