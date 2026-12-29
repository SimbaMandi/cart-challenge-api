import { prisma } from "../config/db.js";

export const getCartItems = async (req, res) => {
  try {
    const items = await prisma.cartItem.findMany();
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not get cart items" });
  }
};

export const addCartItem = async (req, res) => {
  try {
    const item = await prisma.cartItem.create({ data: req.body });
    res.status(201).json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not add the item" });
  }
};

export const clearCartItems = async (req, res) => {
  try {
    await prisma.cartItem.deleteMany();
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not clear the cart" });
  }
};