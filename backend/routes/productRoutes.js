import express from "express";
import { body } from "express-validator";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getProducts,
  getProductById,
} from "../controllers/productController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: GET /api/products
router.get("/", getProducts);

// Public: GET /api/products/:id
router.get("/:id", getProductById);

// Admin: POST /api/products
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("price").isNumeric().withMessage("Price must be numeric"),
    body("category")
      .isIn(["Milk", "Groceries", "Vegetables"])
      .withMessage("Invalid category"),
    body("shop").notEmpty().withMessage("Shop is required"),
  ],
  createProduct
);

// Admin: PUT /api/products/:id
router.put("/:id", protect, authorizeRoles("admin"), updateProduct);

// Admin: DELETE /api/products/:id
router.delete("/:id", protect, authorizeRoles("admin"), deleteProduct);

export default router;

