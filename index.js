import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDb } from "./src/config/db.js";
import cartRoutes from "./src/routes/cartRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Cart API is running" });
});

app.use("/cart-items", cartRoutes);

await connectDb();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});