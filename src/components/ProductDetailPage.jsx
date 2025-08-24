
// import React, { useState } from 'react';
// import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
// import { auth } from '../firebase/firebase';
// import LoginPopup from './LoginPopup';
// import ProductCard from './ProductCard';

// const ProductDetailPage = ({ productId, products }) => {
//   const product = products.find(p => p.id === parseInt(productId));
  
//   if (!product) {
//     return (
//       <div className="py-16 text-center">
//         <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
//         <p className="text-gray-600">The product you're looking for doesn't exist.</p>
//       </div>
//     );
//   }

//   const [showLoginPopup, setShowLoginPopup] = useState(false);
  
//   const discountPercentage = product.discountedPrice 
//     ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
//     : 0;

//   const handleAddToCart = () => {
//     if (!auth.currentUser) {
//       setShowLoginPopup(true);
//       return;
//     }
//     // TODO: Implement actual cart addition logic
//     console.log('Adding to cart:', product);
//   };

//   // Suggest other products except the current one
//   const suggestedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

//   return (
//     <div className="py-8">
//       <div className="container mx-auto px-4">
//         <div className="max-w-6xl mx-auto">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//             {/* Product Image */}
//             <div className="relative">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg"
//               />
//               {product.discountedPrice && (
//                 <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-lg font-medium">
//                   -{discountPercentage}% OFF
//                 </div>
//               )}
//             </div>

//             {/* Product Details */}
//             <div className="flex flex-col justify-center">
//               <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
//               {/* Rating */}
//               <div className="flex items-center mb-4">
//                 {[...Array(5)].map((_, i) => (
//                   <Star
//                     key={i}
//                     className={`h-5 w-5 ${
//                       i < Math.floor(product.rating)
//                         ? 'text-yellow-400 fill-current'
//                         : 'text-gray-300'
//                     }`}
//                   />
//                 ))}
//                 <span className="text-gray-600 ml-2">({product.rating} stars)</span>
//               </div>

//               {/* Price */}
//               <div className="mb-6">
//                 {product.discountedPrice ? (
//                   <div className="flex items-center space-x-3">
//                     <span className="text-3xl font-bold text-rose-500">
//                       ${product.discountedPrice}
//                     </span>
//                     <span className="text-xl text-gray-500 line-through">
//                       ${product.price}
//                     </span>
//                     <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
//                       Save ${(product.price - product.discountedPrice).toFixed(2)}
//                     </span>
//                   </div>
//                 ) : (
//                   <span className="text-3xl font-bold text-gray-900">
//                     ${product.price}
//                   </span>
//                 )}
//               </div>

//               {/* Description */}
//               <div className="mb-8">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
//                 <p className="text-gray-600 leading-relaxed">{product.description}</p>
//               </div>

//               {/* Add to Cart Button */}
//               <button 
//                 onClick={handleAddToCart}
//                 className="w-full bg-rose-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-rose-600 transition-colors duration-200 flex items-center justify-center space-x-2"
//               >
//                 <ShoppingBag className="h-5 w-5" />
//                 <span>Add to Cart</span>
//               </button>

//               {/* Login Popup */}
//               {showLoginPopup && (
//                 <LoginPopup onClose={() => setShowLoginPopup(false)} />
//               )}

//               {/* Additional Info */}
//               <div className="mt-8 space-y-4">
//                 <div className="flex items-center space-x-3 text-sm text-gray-600">
//                   <ArrowRight className="h-4 w-4 text-rose-500" />
//                   <span>Free shipping on orders over $100</span>
//                 </div>
//                 <div className="flex items-center space-x-3 text-sm text-gray-600">
//                   <ArrowRight className="h-4 w-4 text-rose-500" />
//                   <span>30-day return policy</span>
//                 </div>
//                 <div className="flex items-center space-x-3 text-sm text-gray-600">
//                   <ArrowRight className="h-4 w-4 text-rose-500" />
//                   <span>Secure payment guaranteed</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Suggested Products */}
//           <div className="mt-16">
//             <h2 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {suggestedProducts.map(suggested => (
//                 <ProductCard key={suggested.id} product={suggested} />
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetailPage;
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, ArrowRight, ArrowLeft } from 'lucide-react';
import { auth } from '../firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import LoginPopup from './LoginPopup';
import ProductCard from './ProductCard';
import { getProductById } from '../firebase/productService';

const ProductDetailPage = ({ productId, products, addToCart, navigate }) => {
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Fetch product details from Firebase
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // First try to find the product in the passed products array
        let foundProduct = products?.find(p => p.id === productId);
        
        // If not found in the array, fetch directly from Firebase
        if (!foundProduct) {
          foundProduct = await getProductById(productId);
        }
        
        setProduct(foundProduct);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [productId, products]);
  
  // Track user authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);
  
  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-500"></div>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <p className="text-gray-600">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  const discountPercentage = product.discountedPrice 
    ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!user) {
      setShowLoginPopup(true);
      return;
    }
    addToCart(product);
   
  };

  // Suggest other products except the current one
  const suggestedProducts = products?.filter(p => p.id !== product.id)?.slice(0, 4) || [];

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => navigate('home')}
            className="flex items-center space-x-2 text-gray-600 hover:text-rose-500 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Products</span>
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg"
              />
              {product.discountedPrice && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-lg font-medium">
                  -{discountPercentage}% OFF
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-gray-600 ml-2">({product.rating} stars)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                {product.discountedPrice ? (
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-rose-500">
                      ${product.discountedPrice}
                    </span>
                    <span className="text-xl text-gray-500 line-through">
                      ${product.price}
                    </span>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                      Save ${(product.price - product.discountedPrice).toFixed(2)}
                    </span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Add to Cart Button */}
              <button 
                onClick={handleAddToCart}
                className="w-full bg-rose-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-rose-600 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Add to Cart</span>
              </button>

              {/* Additional Info */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <ArrowRight className="h-4 w-4 text-rose-500" />
                  <span>Free shipping on orders over $100</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <ArrowRight className="h-4 w-4 text-rose-500" />
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <ArrowRight className="h-4 w-4 text-rose-500" />
                  <span>Secure payment guaranteed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Suggested Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {suggestedProducts.map(suggested => (
                <ProductCard key={suggested.id} product={suggested} navigate={navigate} addToCart={addToCart} />
              ))}
            </div>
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

export default ProductDetailPage;