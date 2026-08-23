import axios from 'axios';

const BASE_URL = `${import.meta.env.VITE_BACKEND_URL}/api`;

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