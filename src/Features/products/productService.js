// import axios from "axios";

// const BASE_URL = "http://localhost:4000/api/products";


// const getProducts = async () => {
//   const response = await axios.get(BASE_URL);
//   return response.data;
// };



// export default { getProducts };     

import axios from "axios";

const BASE_URL = "http://localhost:4000/api/products";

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