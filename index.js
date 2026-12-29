import express from "express";
import "dotenv/config";
import { connectDb } from "./src/config/db.js";
import cartRoutes from "./src/routes/cartRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/cart-items", cartRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Cart API is running" });
});

await connectDb();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});