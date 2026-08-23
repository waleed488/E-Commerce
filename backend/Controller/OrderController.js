import Stripe from "stripe";
import Order from "../modals/Order.js";

const placeOrder = async (req, res) => {
    console.log("ORDER BODY:", req.body);
    const { items, deliveryInfo, paymentMethod, total, userId } = req.body; // ← add userId

    try {
        const newOrder = new Order({
            user: userId || null, // ← now works
            items,
            deliveryInfo,
            paymentMethod,
            total,
            status: paymentMethod === "stripe" ? "Pending Payment" : "Order Placed"
        });

        await newOrder.save();

        if (paymentMethod === "stripe") {
            const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
            
            const line_items = items.map((item) => ({
                price_data: {
                    currency: "usd",
                    product_data: {
                        name: item.name,
                        images: item.image ? [item.image] : [],
                    },
                    unit_amount: Math.round(item.price * 100),
                },
                quantity: item.quantity,
            }));

            // Calculate shipping (if total is greater than subtotal)
            const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
            const shipping = total - subtotal;
            if (shipping > 0) {
                line_items.push({
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Shipping Fee",
                        },
                        unit_amount: Math.round(shipping * 100),
                    },
                    quantity: 1,
                });
            }

            const session = await stripe.checkout.sessions.create({
                payment_method_types: ["card"],
                line_items,
                mode: "payment",
                success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/order?session_id={CHECKOUT_SESSION_ID}&orderId=${newOrder._id}`,
                cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/checkout?payment_failed=true&orderId=${newOrder._id}`,
                metadata: {
                    orderId: newOrder._id.toString(),
                },
            });

            return res.status(201).json({
                message: "Stripe checkout session created",
                session_url: session.url,
                order: newOrder
            });
        }

        res.status(201).json({ message: "Order placed successfully", order: newOrder });
    } catch (error) {
        console.log("FULL ERROR:", error);
        res.status(500).json({ message: "Failed to place order", error: error.message });
    }
}

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch orders", error: error.message });
    }
}

const getUserOrders = async (req, res) => {
    const userId = req.params.userId;

    try {
        const orders = await Order.find({ user: userId }).populate("user", "name email").sort({ createdAt: -1 });
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch user orders", error: error.message });
    }
}

const updateOrderStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.status(200).json({ order });
    } catch (error) {
        res.status(500).json({ message: "Failed to update order status", error: error.message });
    }
}

const verifyStripe = async (req, res) => {
    const { orderId, success } = req.body;
    try {
        if (success === "true" || success === true) {
            const updatedOrder = await Order.findByIdAndUpdate(orderId, { status: "Order Placed" }, { new: true });
            res.json({ success: true, message: "Payment verified successfully", order: updatedOrder });
        } else {
            await Order.findByIdAndDelete(orderId);
            res.json({ success: false, message: "Payment failed/cancelled" });
        }
    } catch (error) {
        console.log("Stripe verification error:", error);
        res.status(500).json({ success: false, message: "Failed to verify payment", error: error.message });
    }
}

export { getAllOrders, getUserOrders, placeOrder, updateOrderStatus, verifyStripe };
