import axios from "axios";

const BASE_URL = "http://localhost:4000/api/orders";

const placeOrder = async (orderData) => {
  const { data } = await axios.post(`${BASE_URL}/place`, orderData);
  return data;
};

const getUserOrders = async (email) => {
  const { data } = await axios.get(`${BASE_URL}/user/${email}`);
  return data;
};

const getAllOrders = async () => {
  const { data } = await axios.get(`${BASE_URL}/all`);
  return data;
};

const updateOrderStatus = async ({ id, status }) => {
  const { data } = await axios.put(`${BASE_URL}/status/${id}`, { status });
  return data;
};

const orderService = { placeOrder, getUserOrders, getAllOrders , updateOrderStatus };
export default orderService;