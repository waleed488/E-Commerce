import axios from 'axios';

const BASE_URL = 'http://localhost:4000/api';

// register
const register = async (userData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/register`, userData);
  return data;
};

// login
const login = async (userData) => {
  const { data } = await axios.post(`${BASE_URL}/auth/login`, userData);
  return data;
};

const authService = { register, login };
export default authService;