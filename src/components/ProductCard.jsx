// export default function ProductCard({ product }) {
//   return (
//     <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100">

     
//       <div className="relative overflow-hidden">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
//         />

      
//         {product.discount > 0 && (
//           <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
//             -{product.discount}%
//           </span>
//         )}

      
//         {product.featured && (
//           <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
//             Featured
//           </span>
//         )}
//       </div>

      
//       <div className="p-5 flex flex-col gap-2">

//         <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
//           {product.name}
//         </h3>

//         <p className="text-sm text-gray-500">{product.brand}</p>

       
//         <div className="flex items-center gap-2 text-sm text-yellow-500">
//           ⭐ {product.rating}
//           <span className="text-gray-400">({product.reviews} reviews)</span>
//         </div>

     
//         <div className="flex items-center gap-3 mt-2">
//           <span className="text-xl font-bold text-gray-900">
//             ${product.price}
//           </span>

//           {product.discount > 0 && (
//             <span className="text-sm text-gray-400 line-through">
//               ${(product.price / (1 - product.discount / 100)).toFixed(0)}
//             </span>
//           )}
//         </div>

     
//         <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl transition duration-200">
//           Add to Cart
//         </button>

       
//   <a
//     href={`/product/${product.id}`}
//     className="mt-2 text-blue-600 hover:underline text-center"
//   >
//     View Details
//   </a>
//       </div>
//     </div>
//   );
// }

import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product._id}`} className="text-gray-700 cursor-pointer">
      <div className="overflow-hidden">
        {/* Image with hover scale effect */}
        <img
          src={product.image[0]}
          alt={product.name}
          className="hover:scale-110 transition ease-in-out duration-300"
        />
      </div>
      
      {/* minimalist content */}
      <p className="pt-3 pb-1 text-sm">{product.name}</p>
      <p className="text-sm font-medium">${product.price}</p>
    </Link>
  );
}