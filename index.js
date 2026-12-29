import express from "express";
import "dotenv/config";
import { connectDb } from "./src/config/db.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Cart API is running" });
});

await connectDb();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});