import { z } from "zod";

export const cartItemSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.number().int().positive("Price must be above 0"),
});