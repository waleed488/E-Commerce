import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
     image: {
        type: [String],
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    subCategory: {
        type: String,
        required: true,
    },
    sizes: {
        type: [String],
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    isBestseller: {
        type: Boolean,
        default: false,
    },
   
}, { timestamps: true })

const Product = mongoose.model("Product", ProductSchema)

export default Product