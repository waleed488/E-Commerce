import axios from 'axios';

const RAW_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-production-f275.up.railway.app';
const BACKEND_URL = RAW_BACKEND_URL.replace(/\/+$/, '');
const BASE_URL = `${BACKEND_URL}/api`;

// register
const register = async (userData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/register`, userData, { withCredentials: true });
  return data;
};

// login
const login = async (userData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/login`, userData, { withCredentials: true });
  return data;
};

const authService = { register, login };
export default authService