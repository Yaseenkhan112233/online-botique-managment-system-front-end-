// import React from 'react';
// import { Router, useRouter } from './components/RouterContext';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import HomePage from './components/HomePage';
// import LatestProductsPage from './components/LatestProductsPage';
// import DiscountedProductsPage from './components/DiscountedProductsPage';
// import ProductDetailPage from './components/ProductDetailPage';
// import BlogPage from './components/BlogPage';
// import BlogDetailPage from './components/BlogDetailPage';
// import ReturnPoliciesPage from './components/ReturnPoliciesPage';
// import ContactPage from './components/ContactPage';
// import CartPage from './components/CartPage';
// import { products, blogs } from './components/DataConstants';

// // Main App Component
// const App = () => {
//   const { currentRoute, routeParams, navigate, cartCount } = useRouter();

//   const renderPage = () => {
//     switch (currentRoute) {
//       case 'home':
//         return <HomePage navigate={navigate} products={products} blogs={blogs} />;
//       case 'latest-products':
//         return <LatestProductsPage navigate={navigate} products={products} />;
//       case 'discounted-products':
//         return <DiscountedProductsPage navigate={navigate} products={products} />;
//       case 'product-detail':
//         return <ProductDetailPage productId={routeParams.productId} products={products} />;
//       case 'blog':
//         return <BlogPage navigate={navigate} blogs={blogs} />;
//       case 'blog-detail':
//         return <BlogDetailPage blogId={routeParams.blogId} blogs={blogs} navigate={navigate} />;
//       case 'return-policies':
//         return <ReturnPoliciesPage />;
//       case 'contact':
//         return <ContactPage />;
//       case 'cart':
//         return <CartPage />;
//       default:
//         return <HomePage navigate={navigate} products={products} blogs={blogs} />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header currentRoute={currentRoute} navigate={navigate} cartCount={cartCount} />
//       <main className="flex-1">
//         {renderPage()}
//       </main>
//       <Footer navigate={navigate} />
//     </div>
//   );
// };

// // Root Component
// const BoutiqueWebsite = () => {
//   return (
//     <Router>
//       <App />
//     </Router>
//   );
// };

// export default BoutiqueWebsite;
import React, { useState, useEffect } from 'react';
import { Router, useRouter } from './components/RouterContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import LatestProductsPage from './components/LatestProductsPage';
import DiscountedProductsPage from './components/DiscountedProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import BlogPage from './components/BlogPage';
import BlogDetailPage from './components/BlogDetailPage';
import ReturnPoliciesPage from './components/ReturnPoliciesPage';
import ContactPage from './components/ContactPage';
import CartPage from './components/CartPage';
import { blogs } from './components/DataConstants';
import { getAllProducts } from './firebase/productService';

// Main App Component
const App = () => {
  const { currentRoute, routeParams, navigate, cartCount, addToCart } = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from Firebase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsData = await getAllProducts();
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage navigate={navigate} products={products} blogs={blogs} addToCart={addToCart} />;
      case 'latest-products':
        return <LatestProductsPage navigate={navigate} products={products} addToCart={addToCart} />;
      case 'discounted-products':
        return <DiscountedProductsPage navigate={navigate} products={products} addToCart={addToCart} />;
      case 'product-detail':
        return <ProductDetailPage productId={routeParams.productId} products={products} addToCart={addToCart} navigate={navigate} />;
      case 'blog':
        return <BlogPage navigate={navigate} blogs={blogs} />;
      case 'blog-detail':
        return <BlogDetailPage blogId={routeParams.blogId} blogs={blogs} navigate={navigate} />;
      case 'return-policies':
        return <ReturnPoliciesPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      default:
        return <HomePage navigate={navigate} products={products} blogs={blogs} addToCart={addToCart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentRoute={currentRoute} navigate={navigate} cartCount={cartCount} />
      <main className="flex-1">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-500"></div>
          </div>
        ) : (
          renderPage()
        )}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
};

// Root Component
const BoutiqueWebsite = () => {
  return (
    <Router>
      <App />
    </Router>
  );
};

export default BoutiqueWebsite;