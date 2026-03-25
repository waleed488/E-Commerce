// import Order from "../modals/Order.js";


// const placeOrder=async(req,res)=>{
//     console.log("ORDER BODY:", req.body);
//     const {items,deliveryInfo,paymentMethod,total}=req.body;

//     try{
//         const newOrder=new Order({
//             user: userId || null,
//             items,
//             deliveryInfo,
//             paymentMethod,
//             total
//         })

//         await newOrder.save();
//         res.status(201).json({message:"Order placed successfully",order:newOrder})
//     }catch(error){
//         console.log("FULL ERROR:", error); 
//         res.status(500).json({message:"Failed to place order",error:error.message})
//     }
// }



// const getAllOrders=async(req,res)=>{

//     try{
//       const orders=await Order.find().populate("user","name email").sort({createdAt:-1});
//       res.status(200).json({orders})
//     }catch(error){
//         res.status(500).json({message:"Failed to fetch orders",error:error.message})
       
//     }

// }

// const getUserOrders=async(req,res)=>{
//     const userId=req.params.userId;

//     try{
//         const orders=await Order.find({user:userId}).populate("user","name email").sort({createdAt:-1});
//         res.status(200).json({orders})
//     }catch(error){
//         res.status(500).json({message:"Failed to fetch user orders",error:error.message})
//     }
// }


// const updateOrderStatus = async (req, res) => {
//     const { id } = req.params;
//     const { status } = req.body;

//     try {
//         const order = await Order.findByIdAndUpdate(
//             id,
//             { status },
//             { new: true }
//         );
//         if (!order) return res.status(404).json({ message: "Order not found" });
//         res.status(200).json({ order });
//     } catch (error) {
//         res.status(500).json({ message: "Failed to update order status", error: error.message });
//     }
// }

// export { getAllOrders, getUserOrders, placeOrder, updateOrderStatus };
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
            total
        });

        await newOrder.save();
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

export { getAllOrders, getUserOrders, placeOrder, updateOrderStatus };
