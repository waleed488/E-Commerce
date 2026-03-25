import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllOrders, updateOrderStatus } from "../Features/orders/orderSlice";

const OrderAdmin = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.adminOrders);
  const isLoading = useSelector((state) => state.orders.isLoading);

  useEffect(() => {
    dispatch(fetchAllOrders()); // ← fetch all orders from MongoDB
  }, [dispatch]);

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateOrderStatus({ id, status: newStatus }));
  };

  if (isLoading) return <p className="p-6">Loading orders...</p>;

  return (
    <div className="border-t pt-14 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        ORDERS <span className="w-10 h-0.5 bg-gray-800 inline-block"></span>
      </h2>

      {orders.length === 0 && (
        <p className="text-gray-500">No orders yet.</p>
      )}

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order._id}
            className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-4 items-start border rounded p-5 bg-white shadow-sm text-gray-700 text-sm">

            <div className="text-4xl self-center">📦</div>

            <div>
              <p className="font-medium text-base">
                {order.items.map((item, i) => (
                  <span key={i}>
                    {item.name} x {item.quantity} ({item.size})
                    {i < order.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-2 font-semibold">
                {order.deliveryInfo?.firstName} {order.deliveryInfo?.lastName}
              </p>
              <p className="text-gray-500 mt-1">{order.deliveryInfo?.street},</p>
              <p className="text-gray-500">
                {order.deliveryInfo?.city}, {order.deliveryInfo?.state},{" "}
                {order.deliveryInfo?.country}, {order.deliveryInfo?.zipcode}
              </p>
            </div>

            <div className="space-y-1 text-gray-600">
              <p>Items: {order.items.length}</p>
              <p>Method: {order.paymentMethod}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>

            <p className="text-base font-semibold self-center">${order.total}</p>

            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
              className="border-2 border-pink-400 rounded px-3 py-2 text-sm font-medium text-gray-700 focus:outline-none self-center w-full">
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderAdmin;