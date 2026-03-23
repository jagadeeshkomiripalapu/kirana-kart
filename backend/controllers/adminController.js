import { validationResult } from "express-validator";
import ExcelJS from "exceljs";
import Order from "../models/Order.js";

export const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = ["Pending", "Packed", "Delivered"];

  if (!allowedStatuses.includes(status)) {
    res.status(400);
    return next(new Error("Invalid status value"));
  }

  try {
    const order = await Order.findById(id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (error) {
    next(error);
  }
};

export const deleteOrder = async (req, res, next) => {
  const { id } = req.params;

  try {
    const order = await Order.findByIdAndDelete(id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const exportOrdersToExcel = async (req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("items.product", "name")
      .sort({ createdAt: -1 });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Orders");

    worksheet.columns = [
      { header: "Order ID", key: "orderId", width: 28 },
      { header: "User Name", key: "userName", width: 20 },
      { header: "User Email", key: "userEmail", width: 25 },
      { header: "Total Price", key: "totalPrice", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Created At", key: "createdAt", width: 22 },
      { header: "Items", key: "items", width: 50 },
    ];

    orders.forEach((order) => {
      worksheet.addRow({
        orderId: order._id.toString(),
        userName: order.user?.name || "",
        userEmail: order.user?.email || "",
        totalPrice: order.totalPrice,
        status: order.status,
        createdAt: order.createdAt,
        items: order.items
          .map(
            (item) =>
              `${item.product?.name || ""} x${item.quantity} @ ${item.price}`
          )
          .join("; "),
      });
    });

    worksheet.getRow(1).font = { bold: true };

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=kirana-kart-orders.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    next(error);
  }
};

