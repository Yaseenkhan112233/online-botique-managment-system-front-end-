// import React, { useState } from 'react';
// import { Search, Filter } from 'lucide-react';
// import ProductCard from './ProductCard';

// const DiscountedProductsPage = ({ navigate, products }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortBy, setSortBy] = useState('name');
  
//   const discountedProducts = products.filter(p => p.category === 'discounted');
  
//   const filteredProducts = discountedProducts
//     .filter(product => 
//       product.name.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//     .sort((a, b) => {
//       if (sortBy === 'name') return a.name.localeCompare(b.name);
//       if (sortBy === 'price') return a.price - b.price;
//       if (sortBy === 'rating') return b.rating - a.rating;
//       if (sortBy === 'discount') return (a.price - a.discountedPrice) - (b.price - b.discountedPrice);
//       return 0;
//     });

//   return (
//     <div className="py-8">
//       <div className="container mx-auto px-4">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">Special Offers</h1>
//           <p className="text-gray-600 mb-6">Save big with our discounted products</p>
          
//           {/* Search and Filter */}
//           <div className="flex flex-col sm:flex-row gap-4 mb-6">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//               <input
//                 type="text"
//                 placeholder="Search discounted products..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//               />
//             </div>
            
//             <div className="flex items-center space-x-2">
//               <Filter className="h-4 w-4 text-gray-600" />
//               <select
//                 value={sortBy}
//                 onChange={(e) => setSortBy(e.target.value)}
//                 className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
//               >
//                 <option value="name">Sort by Name</option>
//                 <option value="price">Sort by Price</option>
//                 <option value="rating">Sort by Rating</option>
//                 <option value="discount">Sort by Discount</option>
//               </select>
//             </div>
//           </div>
//         </div>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredProducts.map((product) => (
//             <ProductCard key={product.id} product={product} navigate={navigate} />
//           ))}
//         </div>
        
//         {filteredProducts.length === 0 && (
//           <div className="text-center py-12">
//             <p className="text-gray-500 text-lg">No discounted products found matching your criteria.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DiscountedProductsPage;
import React, { useState } from 'react';
import { Search, Filter, ArrowLeft } from 'lucide-react';
import ProductCard from './ProductCard';

const DiscountedProductsPage = ({ navigate, products, addToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  
  const discountedProducts = products?.filter(p => p.category === 'discounted') || [];
  
  const filteredProducts = discountedProducts
    .filter(product => 
      product?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return (a.price - a.discountedPrice) - (b.price - b.discountedPrice);
      return 0;
    });

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <button 
          onClick={() => navigate('home')}
          className="flex items-center space-x-2 text-gray-600 hover:text-rose-500 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Special Offers</h1>
          <p className="text-gray-600 mb-6">Save big with our discounted products</p>
          
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search discounted products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="rating">Sort by Rating</option>
                <option value="discount">Sort by Discount</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No discounted products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscountedProductsPage;