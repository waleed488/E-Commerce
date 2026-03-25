import { Trash } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, removeProduct } from "../Features/products/productSlice";

const Listitem = () => {
  const productss = useSelector((state) => state.products.products);
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.products.isLoading);


   useEffect(() => {
    dispatch(fetchProducts()); // ← fetch from MongoDB on load
  }, [dispatch]);
  

  const handleDelete = async (id) => {
    const result = await dispatch(removeProduct(id));
    if (removeProduct.fulfilled.match(result)) {
      toast.success("Product deleted!");
    } else {
      toast.error("Failed to delete product");
    }
  };

   if (isLoading) return <p className="p-6">Loading products...</p>;



  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">All Products</h2>

      {productss.length === 0 && <p>No products added yet.</p>}

      {productss.map((product) => (
        <div key={product._id} className="border p-4 mb-4 rounded">
          <h3 className="font-semibold">{product.name}</h3>
          <p>Price: {product.price}</p>
          <p>Category: {product.category}</p>
          <button onClick={() => dispatch(removeProduct(product._id))} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">
            <Trash className="w-4 h-4" /> 
          </button>

          {product.image.length > 0 && (
            <img
              src={product.image[0]}
              className="w-24 mt-2"
              alt="product"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default Listitem;