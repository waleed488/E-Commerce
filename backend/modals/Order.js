
import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false, // ← false for now, true after auth is connected
  },
  items: [
    {
      id: String,
      name: String,
      price: Number,
      quantity: Number,
      size: String,
      image: String,
    },
  ],
  deliveryInfo: {
    firstName: String,
    lastName: String,
    email: String,
    street: String,
    city: String,
    state: String,
    zipcode: String,
    country: String,
    phone: String,
  },
  paymentMethod: {
    type: String,
    enum: ["cod", "stripe", "razorpay"],
    default: "cod",
  },
  total: Number,
  status: {
    type: String,
    default: "Order Placed",
  },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;