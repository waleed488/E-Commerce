import express from "express";
import { getAllOrders, getUserOrders, placeOrder, updateOrderStatus } from "../Controller/OrderController.js";
const OrderRouter=express.Router();

OrderRouter.post("/place",placeOrder);
OrderRouter.get("/all",getAllOrders);
OrderRouter.get("/user/:userId",getUserOrders);
OrderRouter.put("/status/:id",updateOrderStatus);

export default OrderRouter;