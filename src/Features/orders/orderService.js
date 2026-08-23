import axios from "axios";

const RAW_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-production-f275.up.railway.app';
const BACKEND_URL = RAW_BACKEND_URL.replace(/\/+$/, '');
const BASE_URL = `${BACKEND_URL}/api/orders`;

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

const verifyStripe = async ({ orderId, success }) => {
  const { data } = await axios.post(`${BASE_URL}/verify-stripe`, { orderId, success });
  return data;
};

const orderService = { placeOrder, getUserOrders, getAllOrders, updateOrderStatus, verifyStripe };
export default orderService;