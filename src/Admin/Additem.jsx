// import { Upload } from "lucide-react";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { v4 as uuid } from "uuid";
// import { addProduct } from "../Features/products/productSlice";

// const Additem = ( ) => {

//      const dispatch=useDispatch();
//      const products=useSelector(state=>state.products);

//   const [image, setImage] = useState([null, null, null, null]);
//   const [productName, setProductName] = useState("");
//   const [productDescription, setProductDescription] = useState("");
//   const [productCategory, setProductCategory] = useState("Men");
//   const [productSubCategory, setProductSubCategory] = useState("Topwear");
//   const [productPrice, setProductPrice] = useState("");
//   const [productSizes, setProductSizes] = useState([]);
//   const [isBestseller, setIsBestseller] = useState(false);

//   // when user picks an image, store it at the correct index
//   const handleImageChange = (e, index) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     const updated = [...image];
//     updated[index] = file;
//     setImage(updated);
//   };

//    const imageUrls = image
//     .filter(Boolean)
//     .map(file => URL.createObjectURL(file));

//   const handleAdd = () => {
//     const newProduct = {
//       _id: uuid(),
//       name: productName,
//       description: productDescription,
//       category: productCategory,
//       subCategory: productSubCategory,
//       price: productPrice,
//       sizes: productSizes,
//       date: Date.now(),
//       isBestseller: isBestseller,
//       // images: images.filter(Boolean), 
//       image: imageUrls,
      

//     }

//     console.log('working');
//     console.log(newProduct);
    
//     dispatch(addProduct(newProduct));

//   };

//   return (
//     <div className="p-8 max-w-2xl">

//       {/* Upload Image */}
//       <p className="font-medium mb-3">Upload Image</p>
//       <div className="flex gap-3 mb-6">
//         {[0, 1, 2, 3].map((index) => (
//           <label key={index} className="w-24 h-24 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 overflow-hidden">
//             {image[index] ? (
//               <img src={URL.createObjectURL(image[index])} className="w-full h-full object-cover" />
//             ) : (
//               <>
//                 <Upload size={22} />
//                 <span className="text-xs mt-1">Upload</span>
//               </>
//             )}
//             {/* hidden file input triggered by clicking the label */}
//             <input type="file" className="hidden" onChange={(e) => handleImageChange(e, index)} />
//           </label>
//         ))}
//       </div>

//       {/* Product Name */}
//       <p className="font-medium mb-2">Product name</p>
//       <input type="text" placeholder="Type here"
//         className="w-full border border-gray-300 rounded px-4 py-2 mb-5 outline-none focus:border-gray-400"
//         value={productName} onChange={(e) => setProductName(e.target.value)}
//       />

//       {/* Product Description */}
//       <p className="font-medium mb-2">Product description</p>
//       <textarea placeholder="Write content here" rows={4}
//         className="w-full border border-gray-300 rounded px-4 py-2 mb-5 outline-none focus:border-gray-400 resize-y"
//         value={productDescription} onChange={(e) => setProductDescription(e.target.value)}
//       />

//       {/* Category, Sub Category, Price */}
//       <div className="flex gap-6 mb-5">
//         <div>
//           <p className="font-medium mb-2">Product category</p>
//           <select className="border border-gray-300 rounded px-3 py-2 outline-none"
//             value={productCategory} onChange={(e) => setProductCategory(e.target.value)}>
//             <option>Men</option>
//             <option>Women</option>
//             <option>Kids</option>
//           </select>
//         </div>
//         <div>
//           <p className="font-medium mb-2">Sub category</p>
//           <select className="border border-gray-300 rounded px-3 py-2 outline-none"
//             value={productSubCategory} onChange={(e) => setProductSubCategory(e.target.value)}>
//             <option>Topwear</option>
//             <option>Bottomwear</option>
//             <option>Winterwear</option>
//           </select>
//         </div>
//         <div>
//           <p className="font-medium mb-2">Product Price</p>
//           <input type="number"
//             className="border border-gray-300 rounded px-3 py-2 w-24 outline-none"
//             value={productPrice} onChange={(e) => setProductPrice(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* Product Sizes */}
//       <p className="font-medium mb-3">Product Sizes</p>
//       <div className="flex gap-2 mb-5">
//         {["S", "M", "L", "XL", "XXL"].map((size) => (
//           <button key={size}
//             onClick={() => setProductSizes(prev =>
//               prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
//             )}
//             className={`px-4 py-2 text-sm rounded ${productSizes.includes(size) ? "bg-pink-300" : "bg-pink-100"}`}>
//             {size}
//           </button>
//         ))}
//       </div>

//       {/* Bestseller */}
//       <div className="flex items-center gap-2 mb-6">
//         <input type="checkbox" id="bestseller" className="w-4 h-4"
//           checked={isBestseller} onChange={(e) => setIsBestseller(e.target.checked)} />
//         <label htmlFor="bestseller" className="text-sm">Add to bestseller</label>
//       </div>

//       <button onClick={handleAdd} className="bg-black text-white px-10 py-3 rounded font-semibold tracking-widest">
//         ADD
//       </button>

//     </div>
//   );
// };

// export default Additem;


import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify"; // ← ADD THIS
import { addProduct } from "../Features/products/productSlice";

const Additem = () => {
  const dispatch = useDispatch();
  // const products = useSelector(state => state.products);

  const [image, setImage] = useState([null, null, null, null]);
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [productCategory, setProductCategory] = useState("Men");
  const [productSubCategory, setProductSubCategory] = useState("Topwear");
  const [productPrice, setProductPrice] = useState("");
  const [productSizes, setProductSizes] = useState([]);
  const [isBestseller, setIsBestseller] = useState(false);
   const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    const updated = [...image];
    updated[index] = file;
    setImage(updated);
  };

  const imageUrls = image
    .filter(Boolean)
    .map(file => URL.createObjectURL(file));

  // // ✅ only handleAdd changed
  // const handleAdd = async () => {
  //   const newProduct = {
  //     _id: uuid(),                          // ← kept your id
  //     name: productName,
  //     description: productDescription,
  //     category: productCategory,
  //     subCategory: productSubCategory,
  //     price: productPrice,
  //     sizes: productSizes,
  //     date: Date.now(),
  //     isBestseller: isBestseller,
  //     image: imageUrls,
  //   };

  //   try {
  //     await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/products/productadd`, newProduct); // ← ADD
  //     dispatch(addProduct(newProduct));     // ← kept your dispatch
  //     toast.success("Product added!");      // ← ADD
  //   } catch (error) {
  //     toast.error("Failed to add product"); // ← ADD
  //   }
  // };
  const handleAdd = async () => {
    if (!productName || !productDescription || !productPrice || productSizes.length === 0) {
      toast.error("Please fill all fields and select at least one size");
      return;
    }

    try {
      setIsLoading(true);
      

       const token = localStorage.getItem("token"); 
      // ← FormData for file upload (multer needs this)
      const formData = new FormData();
      formData.append("name", productName);
      formData.append("description", productDescription);
      formData.append("category", productCategory);
      formData.append("subCategory", productSubCategory);
      formData.append("price", productPrice);
      formData.append("sizes", JSON.stringify(productSizes));
      formData.append("isBestseller", isBestseller);

      image.forEach((img, i) => {
        if (img) formData.append(`image${i}`, img);
      });

      const RAW_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-production-f275.up.railway.app';
      const BACKEND_URL = RAW_BACKEND_URL.replace(/\/+$/, '');
      const response = await fetch(`${BACKEND_URL}/api/products/productadd`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`
        }
        // ← no Content-Type header, browser sets it automatically
      });

      const data = await response.json();

      if (data.success) {
        dispatch(addProduct(data.product)); // ← real product from MongoDB
        toast.success("Product added!");

        // reset form
        setImage([null, null, null, null]);
        setProductName("");
        setProductDescription("");
        setProductPrice("");
        setProductSizes([]);
        setIsBestseller(false);
      } else {
        toast.error(data.message || "Failed to add product");
      }
    } catch (error) {
      toast.error("Failed to add product");
    } finally {
      setIsLoading(false);
    }
  };

  // ---- rest of JSX stays exactly the same ----
  return (
    <div className="p-8 max-w-2xl">

      <p className="font-medium mb-3">Upload Image</p>
      <div className="flex gap-3 mb-6">
        {[0, 1, 2, 3].map((index) => (
          <label key={index} className="w-24 h-24 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 overflow-hidden">
            {image[index] ? (
              <img src={URL.createObjectURL(image[index])} className="w-full h-full object-cover" />
            ) : (
              <>
                <Upload size={22} />
                <span className="text-xs mt-1">Upload</span>
              </>
            )}
            <input type="file" className="hidden" onChange={(e) => handleImageChange(e, index)} />
          </label>
        ))}
      </div>

      <p className="font-medium mb-2">Product name</p>
      <input type="text" placeholder="Type here"
        className="w-full border border-gray-300 rounded px-4 py-2 mb-5 outline-none focus:border-gray-400"
        value={productName} onChange={(e) => setProductName(e.target.value)}
      />

      <p className="font-medium mb-2">Product description</p>
      <textarea placeholder="Write content here" rows={4}
        className="w-full border border-gray-300 rounded px-4 py-2 mb-5 outline-none focus:border-gray-400 resize-y"
        value={productDescription} onChange={(e) => setProductDescription(e.target.value)}
      />

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-5">
        <div className="w-full sm:w-auto">
          <p className="font-medium mb-2">Product category</p>
          <select className="border border-gray-300 rounded px-3 py-2 outline-none w-full sm:w-auto"
            value={productCategory} onChange={(e) => setProductCategory(e.target.value)}>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>
        <div className="w-full sm:w-auto">
          <p className="font-medium mb-2">Sub category</p>
          <select className="border border-gray-300 rounded px-3 py-2 outline-none w-full sm:w-auto"
            value={productSubCategory} onChange={(e) => setProductSubCategory(e.target.value)}>
            <option>Topwear</option>
            <option>Bottomwear</option>
            <option>Winterwear</option>
          </select>
        </div>
        <div className="w-full sm:w-auto">
          <p className="font-medium mb-2">Product Price</p>
          <input type="number"
            className="border border-gray-300 rounded px-3 py-2 w-full sm:w-24 outline-none"
            value={productPrice} onChange={(e) => setProductPrice(e.target.value)}
          />
        </div>
      </div>

      <p className="font-medium mb-3">Product Sizes</p>
      <div className="flex gap-2 mb-5">
        {["S", "M", "L", "XL", "XXL"].map((size) => (
          <button key={size}
            onClick={() => setProductSizes(prev =>
              prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
            )}
            className={`px-4 py-2 text-sm rounded ${productSizes.includes(size) ? "bg-pink-300" : "bg-pink-100"}`}>
            {size}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-6">
        <input type="checkbox" id="bestseller" className="w-4 h-4"
          checked={isBestseller} onChange={(e) => setIsBestseller(e.target.checked)} />
        <label htmlFor="bestseller" className="text-sm">Add to bestseller</label>
      </div>

      <button onClick={handleAdd} className="bg-black text-white px-10 py-3 rounded font-semibold tracking-widest">
        ADD
      </button>

    </div>
  );
};

export default Additem;