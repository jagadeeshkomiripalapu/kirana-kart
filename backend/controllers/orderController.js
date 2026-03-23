import { validationResult } from "express-validator";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { syncOrderToFirebase } from "../utils/firebase.js";

export const createOrder = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error("Validation failed"));
  }

  const { items } = req.body;

  try {
    // Load product prices and calculate total
    const productIds = items.map((i) => i.product);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(products.map((p) => [p._id.toString(), p]));

    let calculatedItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = productMap.get(item.product);
      if (!product) {
        res.status(400);
        throw new Error("Invalid product in order");
      }
      const price = product.price;
      const quantity = item.quantity || 1;
      const lineTotal = price * quantity;
      totalPrice += lineTotal;

      calculatedItems.push({
        product: product._id,
        quantity,
        price,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      items: calculatedItems,
      totalPrice,
    });

    // Optional Firebase sync (non-blocking)
    syncOrderToFirebase(order).catch(() => {});

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const order = await Order.findById(id).populate("items.product", "name price");
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    // Ensure user can only access their own order (unless admin checked in admin routes)
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized to view this order");
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

