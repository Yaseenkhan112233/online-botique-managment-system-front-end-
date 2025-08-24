// import React from 'react';
// import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
// import Carousel from './Carousel';
// import ProductCard from './ProductCard';
// import BlogCard from './BlogCard';

// const HomePage = ({ navigate, products, blogs }) => {
//   const latestProducts = products.filter(p => p.category === 'latest').slice(0, 4);
//   const discountedProducts = products.filter(p => p.category === 'discounted').slice(0, 4);
//   const featuredBlog = blogs[0];

//   return (
//     <div>
//       {/* Hero Carousel */}
//       <Carousel />

//       {/* Latest Products Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Products</h2>
//               <p className="text-gray-600">Discover our newest arrivals</p>
//             </div>
//             <button
//               onClick={() => navigate('latest-products')}
//               className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
//             >
//               <span>See All</span>
//               <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {latestProducts.map((product) => (
//               <ProductCard key={product.id} product={product} navigate={navigate} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Discounted Products Section */}
//       <section className="py-16">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">Special Offers</h2>
//               <p className="text-gray-600">Don't miss these amazing deals</p>
//             </div>
//             <button
//               onClick={() => navigate('discounted-products')}
//               className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
//             >
//               <span>See All</span>
//               <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {discountedProducts.map((product) => (
//               <ProductCard key={product.id} product={product} navigate={navigate} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Return Policies Section */}
//       <section className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Return Policy</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <ArrowRight className="h-8 w-8 text-rose-500 transform rotate-180" />
//                 </div>
//                 <h3 className="font-semibold text-gray-900 mb-2">Easy Returns</h3>
//                 <p className="text-gray-600">30-day return policy on all items</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <ShoppingBag className="h-8 w-8 text-rose-500" />
//                 </div>
//                 <h3 className="font-semibold text-gray-900 mb-2">Free Exchanges</h3>
//                 <p className="text-gray-600">Free size and color exchanges</p>
//               </div>
//               <div className="text-center">
//                 <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <Star className="h-8 w-8 text-rose-500" />
//                 </div>
//                 <h3 className="font-semibold text-gray-900 mb-2">Quality Guarantee</h3>
//                 <p className="text-gray-600">100% satisfaction guaranteed</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Blog Section */}
//       <section className="py-16">
//         <div className="container mx-auto px-4">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h2 className="text-3xl font-bold text-gray-900 mb-2">From Our Blog</h2>
//               <p className="text-gray-600">Fashion tips and style inspiration</p>
//             </div>
//             <button
//               onClick={() => navigate('blog')}
//               className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
//             >
//               <span>See All</span>
//               <ArrowRight className="h-4 w-4" />
//             </button>
//           </div>
          
//           <div className="max-w-2xl mx-auto">
//             <BlogCard blog={featuredBlog} navigate={navigate} />
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;

import React from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import Carousel from './Carousel';
import ProductCard from './ProductCard';
import BlogCard from './BlogCard';

const HomePage = ({ navigate, products, blogs, addToCart }) => {
  const latestProducts = products?.filter(p => p.category === 'latest')?.slice(0, 4) || [];
  const discountedProducts = products?.filter(p => p.category === 'discounted')?.slice(0, 4) || [];
  const featuredBlog = blogs[0];

  return (
    <div>
      {/* Hero Carousel */}
      <Carousel />

      {/* Latest Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Products</h2>
              <p className="text-gray-600">Discover our newest arrivals</p>
            </div>
            <button
              onClick={() => navigate('latest-products')}
              className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
            >
              <span>See All</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map((product) => (
              <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Discounted Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Special Offers</h2>
              <p className="text-gray-600">Don't miss these amazing deals</p>
            </div>
            <button
              onClick={() => navigate('discounted-products')}
              className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
            >
              <span>See All</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {discountedProducts.map((product) => (
              <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Return Policies Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Return Policy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="h-8 w-8 text-rose-500 transform rotate-180" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Easy Returns</h3>
                <p className="text-gray-600">30-day return policy on all items</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShoppingBag className="h-8 w-8 text-rose-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Free Exchanges</h3>
                <p className="text-gray-600">Free size and color exchanges</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-rose-500" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Quality Guarantee</h3>
                <p className="text-gray-600">100% satisfaction guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">From Our Blog</h2>
              <p className="text-gray-600">Fashion tips and style inspiration</p>
            </div>
            <button
              onClick={() => navigate('blog')}
              className="flex items-center space-x-2 text-rose-500 hover:text-rose-600 font-medium"
            >
              <span>See All</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <BlogCard blog={featuredBlog} navigate={navigate} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;