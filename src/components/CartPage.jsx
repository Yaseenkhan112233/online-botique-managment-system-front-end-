

// import React from 'react';
// import { ShoppingCart, X, Plus, Minus } from 'lucide-react';
// import { useRouter } from './RouterContext';

// const CartPage = () => {
//   const { 
//     cartItems, 
//     addToCart, 
//     removeFromCart, 
//     updateQuantity,
//     cartTotal,
//     navigate 
//   } = useRouter();

//   const deliveryFee = 5.00; // Fixed delivery fee
//   const total = cartTotal + deliveryFee;

//   // Function to create WhatsApp message
//   const handleCheckout = () => {
//     if (cartItems.length === 0) return;

//     const phoneNumber = "923001234567"; // ✅ Replace with your WhatsApp number (with country code)
    
//     let message = "🛒 *New Order Details*\n\n";
//     cartItems.forEach(item => {
//       message += `• ${item.name} x${item.quantity} = $${(
//         (item.discountedPrice || item.price) * item.quantity
//       ).toFixed(2)}\n`;
//     });
//     message += `\nSubtotal: $${cartTotal.toFixed(2)}`;
//     message += `\nDelivery Fee: $${deliveryFee.toFixed(2)}`;
//     message += `\n*Total: $${total.toFixed(2)}*`;

//     const encodedMessage = encodeURIComponent(message);
//     const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

//     window.open(whatsappURL, "_blank");
//   };

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-6 flex items-center">
//         <ShoppingCart className="h-6 w-6 mr-2" />
//         Your Cart ({cartItems.length} items)
//       </h1>

//       {cartItems.length === 0 ? (
//         <div className="text-center py-12">
//           <p className="text-gray-600 mb-4">Your cart is empty</p>
//           <button
//             onClick={() => navigate('home')}
//             className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600"
//           >
//             Continue Shopping
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-lg shadow-md p-6">
//               {cartItems.map(item => (
//                 <div key={item.id} className="flex py-4 border-b last:border-b-0">
//                   <div className="w-24 h-24 flex-shrink-0">
//                     <img 
//                       src={item.image} 
//                       alt={item.name} 
//                       className="w-full h-full object-cover rounded"
//                     />
//                   </div>
//                   <div className="ml-4 flex-grow">
//                     <div className="flex justify-between">
//                       <h3 className="font-medium">{item.name}</h3>
//                       <button 
//                         onClick={() => removeFromCart(item.id)}
//                         className="text-gray-400 hover:text-rose-500"
//                       >
//                         <X className="h-5 w-5" />
//                       </button>
//                     </div>
//                     <p className="text-sm text-gray-600 mb-2">
//                       ${item.discountedPrice || item.price}
//                     </p>
//                     <div className="flex items-center">
//                       <button 
//                         onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                         className="p-1 rounded-full hover:bg-gray-100"
//                       >
//                         <Minus className="h-4 w-4" />
//                       </button>
//                       <span className="mx-2 w-8 text-center">{item.quantity}</span>
//                       <button 
//                         onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                         className="p-1 rounded-full hover:bg-gray-100"
//                       >
//                         <Plus className="h-4 w-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow-md p-6">
//               <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
//               <div className="space-y-3 mb-6">
//                 <div className="flex justify-between">
//                   <span>Subtotal</span>
//                   <span>${cartTotal.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Delivery Fee</span>
//                   <span>${deliveryFee.toFixed(2)}</span>
//                 </div>
//                 <div className="border-t pt-3 flex justify-between font-bold">
//                   <span>Total</span>
//                   <span>${total.toFixed(2)}</span>
//                 </div>
//               </div>
//               <button
//                 className="w-full bg-rose-500 text-white py-3 rounded-lg hover:bg-rose-600"
//                 onClick={handleCheckout}
//               >
//                 Proceed to Checkout (WhatsApp)
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CartPage;
import React from 'react';
import { ShoppingCart, X, Plus, Minus } from 'lucide-react';
import { useRouter } from './RouterContext';

const CartPage = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity,
    cartTotal,
    navigate 
  } = useRouter();

  const deliveryFee = 5.00; // Fixed delivery fee
  const total = cartTotal + deliveryFee;

  // Function to create WhatsApp message
  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const phoneNumber = "923001234567"; // ✅ Replace with your WhatsApp number (with country code)
    
    let message = "🛒 *New Order Details*\n\n";
    cartItems.forEach(item => {
      message += `• ${item.name} x${item.quantity} = $${(
        (item.discountedPrice || item.price) * item.quantity
      ).toFixed(2)}\n`;
    });
    message += `\nSubtotal: $${cartTotal.toFixed(2)}`;
    message += `\nDelivery Fee: $${deliveryFee.toFixed(2)}`;
    message += `\n*Total: $${total.toFixed(2)}*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center">
        <ShoppingCart className="h-6 w-6 mr-2" />
        Your Cart ({cartItems.length} items)
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('home')}
            className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex py-4 border-b last:border-b-0">
                  <div className="w-24 h-24 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="ml-4 flex-grow">
                    <div className="flex justify-between">
                      <h3 className="font-medium">{item.name}</h3>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-rose-500"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      ${item.discountedPrice || item.price}
                    </p>
                    <div className="flex items-center">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="mx-2 w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                className="w-full bg-rose-500 text-white py-3 rounded-lg hover:bg-rose-600"
                onClick={handleCheckout}
              >
                Proceed to Checkout (WhatsApp)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;