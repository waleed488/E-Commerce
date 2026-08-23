
// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchUserOrders } from '../Features/orders/orderSlice';

// const Orders = () => {
//   const orders = useSelector(state => state.orders.orders);
//   const[isLoading, setIsLoading]=useState(true);
//   const dispatch=useDispatch();



//      useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user") || "{}");
//     if (user?.id) {
//       dispatch(fetchUserOrders(user.id)); // ← fetch from MongoDB
//     }
//   }, [dispatch]);



//   if (isLoading) return <p className="p-6">Loading orders...</p>;



//   return (
//     <div className="border-t pt-14">
//       {orders.length === 0 ? (
//         <p>No orders yet.</p>
//       ) : (
//         <div>
//           <h2 className="text-2xl font-bold mb-4 flex items-center">
//             YOUR ORDERS <span className="ml-2 w-10 h-0.5 bg-gray-800 inline-block"></span>
//           </h2>
//           <ul>
//             {orders.map((order, index) => (
//               <li key={index} className="py-4 border-t border-b text-gray-700">
//                 {order.items.map((item, i) => (
//                   <div key={i} className="flex items-start gap-6">
//                     <img src={item.image} alt={item.name} className="w-16 sm:w-20" />
//                     <div>
//                       <p className="text-xs sm:text-lg font-medium">{item.name}</p>
//                       <div className="flex items-center gap-5 mt-2">
//                         <p>${item.price}</p>
//                         <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">{item.size}</p>
//                       </div>
//                     </div>
//                     {/* ✅ status comes live from Redux */}
//                     <p className="text-sm font-medium text-pink-500">{order.status}</p>
//                   </div>
//                 ))}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;


import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { clearCart } from '../Features/cart/cartSlice';
import { fetchUserOrders, verifyStripePayment } from '../Features/orders/orderSlice';

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orders = useSelector(state => state.orders.orders);
  const isLoading = useSelector(state => state.orders.isLoading); // ← from Redux

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const query = new URLSearchParams(window.location.search);
    const sessionId = query.get("session_id");
    const orderId = query.get("orderId");

    const loadOrders = () => {
      if (user?.id) {
        dispatch(fetchUserOrders(user.id));
      }
    };

    if (sessionId && orderId) {
      dispatch(verifyStripePayment({ orderId, success: true }))
        .then((result) => {
          if (verifyStripePayment.fulfilled.match(result)) {
            dispatch(clearCart());
            toast.success("Payment successful! Your order has been placed.");
          } else {
            toast.error("Payment verification failed.");
          }
          loadOrders();
          // Remove query params from the URL
          navigate("/order", { replace: true });
        })
        .catch(() => {
          loadOrders();
        });
    } else {
      loadOrders();
    }
  }, [dispatch, navigate]);

  if (isLoading) return <p className="p-6">Loading orders...</p>;

  return (
    <div className="border-t pt-14 px-4">
      {orders.length === 0 ? (
        <p className="text-gray-500 p-6">No orders yet.</p>
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            YOUR ORDERS
            <span className="ml-2 w-10 h-0.5 bg-gray-800 inline-block"></span>
          </h2>
          <ul>
            {orders.map((order, index) => (
              <li key={index} className="py-4 border-t border-b text-gray-700">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-6 mb-3">
                    <img src={item.image} alt={item.name} className="w-16 sm:w-20" />
                    <div className="flex-1">
                      <p className="text-xs sm:text-lg font-medium">{item.name}</p>
                      <div className="flex items-center gap-5 mt-2">
                        <p>${item.price}</p>
                        <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">{item.size}</p>
                        <p>Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-pink-500 self-center">
                      ● {order.status}
                    </p>
                  </div>
                ))}
                <p className="text-xs text-gray-400 mt-1">
                  Ordered on: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Orders;