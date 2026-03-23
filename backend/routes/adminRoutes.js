import express from "express";
import { body } from "express-validator";
import {
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  exportOrdersToExcel,
} from "../controllers/adminController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin: GET /api/admin/orders
router.get("/orders", protect, authorizeRoles("admin"), getAllOrders);

// Admin: PATCH /api/admin/orders/:id/status
router.patch(
  "/orders/:id/status",
  protect,
  authorizeRoles("admin"),
  [body("status").notEmpty().withMessage("Status is required")],
  updateOrderStatus
);

// Admin: DELETE /api/admin/orders/:id
router.delete(
  "/orders/:id",
  protect,
  authorizeRoles("admin"),
  deleteOrder
);

// Admin: GET /api/admin/export-orders
router.get(
  "/export-orders",
  protect,
  authorizeRoles("admin"),
  exportOrdersToExcel
);

export default router;

