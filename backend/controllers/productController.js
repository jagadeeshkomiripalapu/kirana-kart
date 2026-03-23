import { validationResult } from "express-validator";
import Product from "../models/Product.js";

export const createProduct = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error("Validation failed"));
  }

  const { name, description, price, imageUrl, category, shop, inStock } = req.body;

  try {
    const product = await Product.create({
      name,
      description,
      price,
      imageUrl,
      category,
      shop,
      inStock,
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  const { id } = req.params;

  try {
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json({ message: "Product removed successfully" });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  const { category, shop } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (shop) filter.shop = shop;

  try {
    const products = await Product.find(filter).populate("shop", "name location");
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const product = await Product.findById(id).populate("shop", "name location");
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

