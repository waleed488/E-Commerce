// import axios from "axios";

// const BASE_URL = `${import.meta.env.VITE_BACKEND_URL}/api/products`;


// const getProducts = async () => {
//   const response = await axios.get(BASE_URL);
//   return response.data;
// };



// export default { getProducts };     

import axios from "axios";

const RAW_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://e-commerce-production-f275.up.railway.app';
const BACKEND_URL = RAW_BACKEND_URL.replace(/\/+$/, '');
const BASE_URL = `${BACKEND_URL}/api/products`;

// get all products
const getProducts = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // ← { success, products }
};

// delete product by id
const deleteProduct = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};

const productService = { getProducts, deleteProduct };
export default productService;