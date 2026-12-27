import express from "express";
import cors from "cors";

import { readFile, writeFile } from "fs/promises";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "./Data/data.json");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const readData = async () => JSON.parse(await readFile(DATA_FILE, "utf-8"));
const saveData = (data) => writeFile(DATA_FILE, JSON.stringify(data, null, 2));

app.get("/api/menu", async (req, res) => {
  try {
    res.json(await readData());
  } catch (err) {
    res.status(500).json({ error: "Could not read data file" });
  }
});

app.post("/api/menu", async (req, res) => {
  try {
    const { name, price, img, description } = req.body;

    if (!name || price === undefined || !img || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const menuItems = await readData();
    const newItem = {
      id: Date.now(),
      name: String(name),
      price: Number(price),
      img: String(img),
      description: String(description),
    };

    menuItems.push(newItem);
    await saveData(menuItems);
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: "Could not save data file" });
  }
});

app.get("/", async (req, res) => {
  res.json("Default API, Server is Running");
});

app.listen(5000, () => {
  console.log("Connected to backend.");
});