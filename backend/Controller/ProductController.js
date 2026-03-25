import { v2 as cloudinary } from "cloudinary";
import Product from "../modals/Product.js";

 const createProduct = async (req, res) => {
    try {
        const {  name, description, category, subCategory, sizes, price, isBestseller } = req.body;

        const imageFiles = Object.values(req.files || {}).flat();

    const imageUrls = await Promise.all(
      imageFiles.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "products",
        });
        return result.secure_url;
      })
    );

        const newProduct = new Product({
            image: imageUrls,
            name,
            description,
            category,
            subCategory,
        sizes: JSON.parse(sizes),
          price: Number(price),
            isBestseller: isBestseller === "true"
        });
        await newProduct.save();
        res.status(201).json({ success: true, product: newProduct });
    } catch (error) {
        res.status(500).json({ message: "Failed to create product", error: error.message });
    }       
};



const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products", error: error.message });
    }
}


 const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
      }
    }

    const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
 
export { createProduct, deleteProduct, getAllProducts, getProductById };



