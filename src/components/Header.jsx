// import React, { useState } from 'react';
// import { ShoppingBag, User, Menu, X } from 'lucide-react';

// const Header = ({ currentRoute, navigate }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navItems = [
//     { label: 'Home', route: 'home' },
//     { label: 'Latest Products', route: 'latest-products' },
//     { label: 'Discounted Products', route: 'discounted-products' },
//     { label: 'Blog', route: 'blog' },
//     { label: 'Return Policies', route: 'return-policies' },
//     { label: 'Contact', route: 'contact' }
//   ];

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="container mx-auto px-4">
//         <div className="flex justify-between items-center py-4">
//           <div className="flex items-center space-x-2">
//             <ShoppingBag className="h-8 w-8 text-rose-500" />
//             <span className="text-2xl font-bold text-gray-900">Boutique</span>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex space-x-8">
//             {navItems.map((item) => (
//               <button
//                 key={item.route}
//                 onClick={() => navigate(item.route)}
//                 className={`text-sm font-medium transition-colors hover:text-rose-500 ${
//                   currentRoute === item.route ? 'text-rose-500' : 'text-gray-700'
//                 }`}
//               >
//                 {item.label}
//               </button>
//             ))}
//           </nav>

//           <div className="flex items-center space-x-4">
//             <button className="hidden lg:flex items-center space-x-2 bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition-colors">
//               <User className="h-4 w-4" />
//               <span>Login</span>
//             </button>

//             {/* Mobile menu button */}
//             <button
//               className="lg:hidden"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="lg:hidden py-4 border-t">
//             <div className="flex flex-col space-y-4">
//               {navItems.map((item) => (
//                 <button
//                   key={item.route}
//                   onClick={() => {
//                     navigate(item.route);
//                     setIsMenuOpen(false);
//                   }}
//                   className={`text-left text-sm font-medium transition-colors hover:text-rose-500 ${
//                     currentRoute === item.route ? 'text-rose-500' : 'text-gray-700'
//                   }`}
//                 >
//                   {item.label}
//                 </button>
//               ))}
//               <button className="flex items-center space-x-2 bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition-colors w-fit">
//                 <User className="h-4 w-4" />
//                 <span>Login</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;
import React, { useState, useEffect, useRef } from "react";
import { ShoppingBag, User, Menu, X, LogOut, ShoppingCart } from "lucide-react";
import { auth, googleProvider } from "../firebase/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const Header = ({ currentRoute, navigate, cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  // Track user state (logged in/out)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Google Login
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsProfileOpen(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Close profile card if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { label: "Home", route: "home" },
    { label: "Latest Products", route: "latest-products" },
    { label: "Discounted Products", route: "discounted-products" },
    { label: "Blog", route: "blog" },
    { label: "Return Policies", route: "return-policies" },
    { label: "Contact", route: "contact" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="h-8 w-8 text-rose-500" />
            <span className="text-2xl font-bold text-gray-900">Boutique</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => navigate(item.route)}
                className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                  currentRoute === item.route
                    ? "text-rose-500"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4 relative" ref={profileRef}>
            {/* Cart Icon */}
            <button
              onClick={() => navigate("cart")}
              className="relative p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile / Login */}
            {!user ? (
              <button
                onClick={handleLogin}
                className="hidden lg:flex items-center space-x-2 bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </button>
            ) : (
              <>
                {/* Profile Image */}
                <img
                  src={user.photoURL || "https://via.placeholder.com/40"}
                  alt="profile"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="h-10 w-10 rounded-full cursor-pointer border-2 border-rose-500"
                />

                {/* Profile Card */}
                {isProfileOpen && (
                  <div className="absolute right-0 top-12 w-64 bg-white rounded-xl shadow-lg border p-4 z-50">
                    <div className="flex items-center space-x-3">
                      <img
                        src={user.photoURL || "https://via.placeholder.com/40"}
                        alt="profile"
                        className="h-12 w-12 rounded-full border"
                      />
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900">
                          {user.displayName || "No Name"}
                        </h3>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <hr className="my-3" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 text-sm w-full bg-gray-100 px-3 py-2 rounded-lg hover:bg-gray-200"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Mobile menu button */}
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  onClick={() => {
                    navigate(item.route);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-sm font-medium transition-colors hover:text-rose-500 ${
                    currentRoute === item.route
                      ? "text-rose-500"
                      : "text-gray-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}

              {/* Cart in Mobile */}
              <button
                onClick={() => {
                  navigate("cart");
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200"
              >
                <ShoppingCart className="h-5 w-5 text-gray-700" />
                <span>Cart ({cartCount})</span>
              </button>

              {!user ? (
                <button
                  onClick={handleLogin}
                  className="flex items-center space-x-2 bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition-colors w-fit"
                >
                  <User className="h-4 w-4" />
                  <span>Login</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <img
                    src={user.photoURL || "https://via.placeholder.com/40"}
                    alt="profile"
                    className="h-10 w-10 rounded-full border"
                  />
                  <div>
                    <p className="text-sm font-semibold">{user.displayName}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-1 text-xs mt-1 bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                    >
                      <LogOut className="h-3 w-3" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
