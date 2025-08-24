// import React, { useState, createContext, useContext } from 'react';

// // Router Context
// const RouterContext = createContext();

// export const Router = ({ children }) => {
//   const [currentRoute, setCurrentRoute] = useState('home');
//   const [routeParams, setRouteParams] = useState({});
//   const [cartItems, setCartItems] = useState([]);
  
//   const navigate = (route, params = {}) => {
//     setCurrentRoute(route);
//     setRouteParams(params);
//   };

//   const addToCart = (product) => {
//     setCartItems(prevItems => {
//       const existingItem = prevItems.find(item => item.id === product.id);
//       if (existingItem) {
//         return prevItems.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }
//       return [...prevItems, { ...product, quantity: 1 }];
//     });
//   };

//   const removeFromCart = (productId) => {
//     setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
//   };

//   const updateQuantity = (productId, newQuantity) => {
//     if (newQuantity < 1) {
//       removeFromCart(productId);
//       return;
//     }
//     setCartItems(prevItems =>
//       prevItems.map(item =>
//         item.id === productId ? { ...item, quantity: newQuantity } : item
//       )
//     );
//   };

//   const getCartCount = () => {
//     return cartItems.reduce((total, item) => total + item.quantity, 0);
//   };

//   const getCartTotal = () => {
//     return cartItems.reduce(
//       (total, item) => total + (item.discountedPrice || item.price) * item.quantity,
//       0
//     );
//   };

//   return (
//     <RouterContext.Provider value={{ 
//       currentRoute, 
//       routeParams, 
//       navigate,
//       cartItems,
//       addToCart,
//       removeFromCart,
//       updateQuantity,
//       cartCount: getCartCount(),
//       cartTotal: getCartTotal()
//     }}>
//       {children}
//     </RouterContext.Provider>
//   );
// };

// export const useRouter = () => {
//   const context = useContext(RouterContext);
//   if (!context) {
//     throw new Error('useRouter must be used within a Router');
//   }
//   return context;
// };
import React, { useState, createContext, useContext, useEffect } from 'react';
import { auth } from '../firebase/firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Router Context
const RouterContext = createContext();

export const Router = ({ children }) => {
  const [currentRoute, setCurrentRoute] = useState('home');
  const [routeParams, setRouteParams] = useState({});
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  
  // Track authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      // Clear cart if user logs out
      if (!currentUser) {
        setCartItems([]);
      }
    });
    return () => unsubscribe();
  }, []);
  
  const navigate = (route, params = {}) => {
    setCurrentRoute(route);
    setRouteParams(params);
  };
  
  const addToCart = (product) => {
    // Only add to cart if user is authenticated
    if (!user) {
      console.log('User must be logged in to add items to cart');
      return;
    }
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };
  
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };
  
  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getCartTotal = () => {
    return cartItems.reduce(
      (total, item) => total + (item.discountedPrice || item.price) * item.quantity,
      0
    );
  };
  
  return (
    <RouterContext.Provider value={{ 
      currentRoute, 
      routeParams, 
      navigate,
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      cartCount: getCartCount(),
      cartTotal: getCartTotal(),
      user
    }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a Router');
  }
  return context;
};