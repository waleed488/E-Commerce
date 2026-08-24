import { Trash } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "../Features/cart/cartSlice";

import { Link } from "react-router-dom";

const Cart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.cartItems);
  

    //Here we replaced cartitems prop with useselector element

     let quantity;
     let subtotal=cartItems.reduce((total,item)=>(
            total+(item.price*item.quantity)
     ),0);

     let Total=0

     const shippingPrice=10
     if(!subtotal)
      Total=0
    else{
      Total=subtotal+shippingPrice;
    }
    
     


  return (
    <div className="border-t pt-14">
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div className="text-2xl mb-3">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              YOUR CART <span className="ml-2 w-10 h-0.5 bg-gray-800"></span>
            </h2>
          </div>
          <ul>
            {cartItems.map((item, index) => (
              <li
                key={index}
                className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_1.2fr_0.8fr] sm:grid-cols-[4fr_0.5fr_0.5fr] items-center gap-4"
              >
               
                <div className="flex items-start gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 sm:w-20"
                  />
                  <div>
                    <p className="text-xs sm:text-lg font-medium">{item.name}</p>
                    <div className="flex items-center gap-5 mt-2">
                      <p>${item.price}</p>
                      <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">
                        {item.size}
                      </p>
                    </div>
                  </div>
                </div>

            
                <input
                  type="number"
                  min={1}
                 value={item.quantity}
                  onChange={(e) => dispatch(updateQuantity({ id: item.id, newQuantity: parseInt(e.target.value) }))}
                  className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1"
                />
                   {/* onChange={(e)=>updateQuantity(item.id,e.target.value)} */}

                <Trash
                  onClick={()=>dispatch(removeFromCart(item.id))}
                  className="w-4 h-4 sm:w-5 sm:h-5 cursor-pointer"
                />
              </li>
            ))}
          </ul>
        </div>
      )}


      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <div className="text-2xl">
             <h2 className="text-2xl font-bold mb-4 flex items-center">
              CART TOTALS <span className="ml-2 w-10 h-0.5 bg-gray-800"></span>
            </h2>
          </div>
          
          <div className="flex flex-col gap-2 mt-2 text-sm">
            <div className="flex justify-between py-2 border-b">
               <p>Subtotal</p>
               <p>${subtotal}</p>
            </div>
            <div className="flex justify-between py-2 border-b">
               <p>Shipping Fee</p>
               <p>${shippingPrice}</p>
            </div>
             <div className="flex justify-between py-2 font-bold text-lg">
               <p>Total</p>
               <p>${Total}</p>
            </div>
           <Link to="/checkout">
              <button className="w-full bg-black text-white py-3 mt-4">
                PROCEED TO CHECKOUT
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;