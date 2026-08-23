import express from "express";
import { getAllOrders, getUserOrders, placeOrder, updateOrderStatus, verifyStripe } from "../Controller/OrderController.js";
const OrderRouter=express.Router();

OrderRouter.post("/place",placeOrder);
OrderRouter.get("/all",getAllOrders);
OrderRouter.get("/user/:userId",getUserOrders);
OrderRouter.put("/status/:id",updateOrderStatus);
OrderRouter.post("/verify-stripe",verifyStripe);

export default OrderRouter;