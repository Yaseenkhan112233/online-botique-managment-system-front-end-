// import React from 'react';
// import { Star, ShoppingCart } from 'lucide-react';
// import { useRouter } from './RouterContext';

// const ProductCard = ({ product }) => {
//   const { navigate, addToCart } = useRouter();
//   return (
//     <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
//       <div className="relative overflow-hidden">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//         {product.discountedPrice && (
//           <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">
//             SALE
//           </div>
//         )}
//       </div>
      
//       <div className="p-4">
//         <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">
//           {product.name}
//         </h3>
        
//         <div className="flex items-center mb-2">
//           {[...Array(5)].map((_, i) => (
//             <Star
//               key={i}
//               className={`h-4 w-4 ${
//                 i < Math.floor(product.rating)
//                   ? 'text-yellow-400 fill-current'
//                   : 'text-gray-300'
//               }`}
//             />
//           ))}
//           <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
//         </div>
        
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             {product.discountedPrice ? (
//               <>
//                 <span className="text-lg font-bold text-rose-500">
//                   ${product.discountedPrice}
//                 </span>
//                 <span className="text-sm text-gray-500 line-through">
//                   ${product.price}
//                 </span>
//               </>
//             ) : (
//               <span className="text-lg font-bold text-gray-900">
//                 ${product.price}
//               </span>
//             )}
//           </div>
          
//           <div className="flex space-x-2">
//             <button
//               onClick={() => navigate('product-detail', { productId: product.id })}
//               className="text-rose-500 hover:text-rose-600 font-medium text-sm"
//             >
//               View Details
//             </button>
//             <button
//               onClick={() => addToCart(product)}
//               className="flex items-center text-white bg-rose-500 hover:bg-rose-600 px-2 py-1 rounded text-sm"
//             >
//               <ShoppingCart className="h-4 w-4 mr-1" />
//               Add
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;


import React, { useState, useEffect } from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { auth } from '../firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import LoginPopup from './LoginPopup';

const ProductCard = ({ product, navigate, addToCart }) => {
  const [user, setUser] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  // Track user authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleAddToCart = () => {
    if (!user) {
      setShowLoginPopup(true);
      return;
    }
    addToCart(product);
  };

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discountedPrice && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">
            SALE
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {product.discountedPrice ? (
              <>
                <span className="text-lg font-bold text-rose-500">
                  ${product.discountedPrice}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${product.price}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                ${product.price}
              </span>
            )}
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => navigate('product-detail', { productId: product.id })}
              className="text-rose-500 hover:text-rose-600 font-medium text-sm"
            >
              View Details
            </button>
            <button
              onClick={handleAddToCart}
              className="flex items-center text-white bg-rose-500 hover:bg-rose-600 px-2 py-1 rounded text-sm transition-colors"
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Login Popup */}
      {showLoginPopup && (
        <LoginPopup onClose={() => setShowLoginPopup(false)} />
      )}
    </div>
  );
};

export default ProductCard;