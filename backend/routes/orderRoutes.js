import express from "express";
import { body } from "express-validator";
import { createOrder, getMyOrders, getOrderById } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// User: POST /api/orders
router.post(
  "/",
  protect,
  [
    body("items")
      .isArray({ min: 1 })
      .withMessage("Items array with at least one item is required"),
    body("items.*.product").notEmpty().withMessage("Product ID is required"),
    body("items.*.quantity")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Quantity must be at least 1"),
  ],
  createOrder
);

// User: GET /api/orders/my
router.get("/my", protect, getMyOrders);

// User/Admin: GET /api/orders/:id
router.get("/:id", protect, getOrderById);

export default router;

