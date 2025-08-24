// import React from 'react';
// import { User, X } from 'lucide-react';
// import { auth, googleProvider } from '../firebase/firebase';
// import { signInWithPopup } from 'firebase/auth';

// const LoginPopup = ({ onClose }) => {
//   const handleGoogleLogin = async () => {
//     try {
//       await signInWithPopup(auth, googleProvider);
//       onClose();
//     } catch (error) {
//       console.error("Login error:", error);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
//         <button 
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
//         >
//           <X className="h-5 w-5" />
//         </button>

//         <div className="text-center">
//           <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-rose-100 mb-4">
//             <User className="h-6 w-6 text-rose-500" />
//           </div>
//           <h3 className="text-lg font-medium text-gray-900 mb-2">Login Required</h3>
//           <p className="text-sm text-gray-500 mb-6">
//             Please login to add items to your cart
//           </p>

//           <button
//             onClick={handleGoogleLogin}
//             className="w-full flex items-center justify-center space-x-2 bg-rose-500 text-white py-2 px-4 rounded-lg hover:bg-rose-600 transition-colors"
//           >
//             <img 
//               src="https://www.google.com/favicon.ico" 
//               alt="Google" 
//               className="h-5 w-5" 
//             />
//             <span>Continue with Google</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPopup;

import React from 'react';
import { X } from 'lucide-react';
import { auth, googleProvider } from '../firebase/firebase';
import { signInWithPopup } from 'firebase/auth';
import { saveUser } from '../firebase/userService';

const LoginPopup = ({ onClose }) => {
  const handleGoogleLogin = async () => {
    try {
      // Sign in with Google
      const result = await signInWithPopup(auth, googleProvider);
      
      // Save user data to Firestore
      if (result.user) {
        await saveUser(result.user);
      }
      
      onClose(); // Close popup after successful login
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 relative">
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Login Required</h2>
          <p className="text-gray-600 mb-6">
            Please log in to add items to your cart and make purchases.
          </p>
          
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-rose-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-rose-600 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M5.84 9.91c.81-2.6 3.3-4.53 6.16-4.53 1.69 0 3.2.69 4.23 1.78l3.27-3.27C17.46 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84z"/>
            </svg>
            <span>Continue with Google</span>
          </button>
          
          <p className="text-xs text-gray-500 mt-4">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;