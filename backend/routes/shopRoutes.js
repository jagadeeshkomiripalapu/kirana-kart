import express from "express";
import { body } from "express-validator";
import {
  createShop,
  updateShop,
  deleteShop,
  getShops,
  getShopById,
} from "../controllers/shopController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: GET /api/shops
router.get("/", getShops);

// Public: GET /api/shops/:id
router.get("/:id", getShopById);

// Admin: POST /api/shops
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("location").notEmpty().withMessage("Location is required"),
    body("contact").notEmpty().withMessage("Contact is required"),
  ],
  createShop
);

// Admin: PUT /api/shops/:id
router.put("/:id", protect, authorizeRoles("admin"), updateShop);

// Admin: DELETE /api/shops/:id
router.delete("/:id", protect, authorizeRoles("admin"), deleteShop);

export default router;

