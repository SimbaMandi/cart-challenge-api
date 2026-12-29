import express from "express";
import {
  getCartItems,
  addCartItem,
  clearCartItems,
} from "../controllers/cartController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { cartItemSchema } from "../validators/cartValidators.js";

const router = express.Router();

router.get("/", getCartItems);
router.post("/", validateRequest(cartItemSchema), addCartItem);
router.delete("/", clearCartItems);

export default router;