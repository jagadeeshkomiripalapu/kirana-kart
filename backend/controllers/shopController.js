import { validationResult } from "express-validator";
import Shop from "../models/Shop.js";

export const createShop = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    return next(new Error("Validation failed"));
  }

  const { name, location, contact } = req.body;

  try {
    const shop = await Shop.create({ name, location, contact });
    res.status(201).json(shop);
  } catch (error) {
    next(error);
  }
};

export const updateShop = async (req, res, next) => {
  const { id } = req.params;

  try {
    const shop = await Shop.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!shop) {
      res.status(404);
      throw new Error("Shop not found");
    }

    res.json(shop);
  } catch (error) {
    next(error);
  }
};

export const deleteShop = async (req, res, next) => {
  const { id } = req.params;

  try {
    const shop = await Shop.findByIdAndDelete(id);
    if (!shop) {
      res.status(404);
      throw new Error("Shop not found");
    }
    res.json({ message: "Shop removed successfully" });
  } catch (error) {
    next(error);
  }
};

export const getShops = async (req, res, next) => {
  try {
    const shops = await Shop.find({});
    res.json(shops);
  } catch (error) {
    next(error);
  }
};

export const getShopById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const shop = await Shop.findById(id);
    if (!shop) {
      res.status(404);
      throw new Error("Shop not found");
    }
    res.json(shop);
  } catch (error) {
    next(error);
  }
};

