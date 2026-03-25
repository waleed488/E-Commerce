import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { addToCart } from '../Features/cart/cartSlice';
import { assets } from '../frontend_assets/assets';

const ProductsPage = () => {
      
  const viewProducts=useSelector(state=>state.products.products);

  const { id } = useParams(); 
  const product = viewProducts.find(p => p._id === id);

  if (!product) {
    return <div className="mt-20 text-center text-xl">Product not found</div>;
  }

   const[selectedImage, setSelectedImage] = useState(product.image[0]);
   const[selectedSize, setSelectedSize] = useState(null);

     const dispatch = useDispatch();

     const Add=()=>{
       if(!selectedSize){
      toast.error("Please choose Size!");
        return;
       }  else{
        dispatch(addToCart({
          id:product._id,
          name:product.name,
          price:product.price,
          image:product.image[0],
          size:selectedSize,
          quantity:1
        }));
        toast.success("Product added to cart!");
       }
     }

  return (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row gap-12">

       
          <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
         
            <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
                {product.image.map((img, index) => (
                    <img 
                       onClick={() => setSelectedImage(img)}
                        src={img} 
                        key={index} 
                        className={`w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border ${selectedImage === img ? 'border-black' : 'border-gray-300'}`} 
                        alt="thumbnail"
                    />
                ))}
            </div>
            
      
            <div className="w-full sm:w-[80%]">
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-auto object-cover rounded-sm" 
              />
            </div>
          </div>

        
          <div className="flex-1">
            <h1 className="font-medium text-2xl mt-2">{product.name}</h1>
            
          
            <div className="flex items-center gap-1 mt-2">
                <img src={assets.star_icon} alt="" className="w-3.5" />
                <img src={assets.star_icon} alt="" className="w-3.5" />
                <img src={assets.star_icon} alt="" className="w-3.5" />
                <img src={assets.star_icon} alt="" className="w-3.5" />
                <img src={assets.star_dull_icon} alt="" className="w-3.5" />
                <p className="pl-2 text-gray-500">(122)</p>
            </div>

            <p className="mt-5 text-3xl font-medium">${product.price}</p>
            <p className="mt-5 text-gray-500 md:w-4/5 leading-relaxed">{product.description}</p>

        
            <div className="flex flex-col gap-4 my-8">
                <p>Select Size</p>
                <div className="flex gap-2">
                    {product.sizes.map((item, index) => (
                        <button onClick={()=>setSelectedSize(item)} key={index} className="border py-2 px-4 bg-gray-100 hover:bg-gray-200 focus:bg-black focus:text-white transition-colors duration-200">
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <button onClick={Add} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700 uppercase tracking-widest transition-transform active:scale-95">
                Add To Cart
            </button>

            <hr className="mt-8 sm:w-4/5 text-gray-300" />

        
            <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
                <p>100% Original product.</p>
                <p>Cash on delivery is available on this product.</p>
                <p>Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage;