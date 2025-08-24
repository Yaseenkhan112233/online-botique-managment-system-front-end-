import React from 'react';
import { Mail, Phone } from 'lucide-react';

const ReturnPoliciesPage = () => {
  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Return & Exchange Policies</h1>
          
          <div className="space-y-8">
            {/* Return Policy */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Return Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p>We want you to be completely satisfied with your purchase. If for any reason you're not happy with your order, you may return it within 30 days of delivery for a full refund.</p>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Items eligible for return:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Items must be in original condition with tags attached</li>
                    <li>Items must be unworn and unwashed</li>
                    <li>Items must be returned in original packaging</li>
                    <li>Return initiated within 30 days of delivery</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Items not eligible for return:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Intimate apparel and swimwear</li>
                    <li>Customized or personalized items</li>
                    <li>Items damaged by customer negligence</li>
                    <li>Items purchased with promotional codes (unless defective)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Exchange Policy */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exchange Policy</h2>
              <div className="space-y-4 text-gray-600">
                <p>We offer free exchanges for size and color within 30 days of delivery. The item must meet the same conditions as our return policy.</p>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">How to request an exchange:</h3>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Contact our customer service team</li>
                    <li>Provide your order number and reason for exchange</li>
                    <li>Print the prepaid return label we'll send you</li>
                    <li>Package the item securely and ship it back</li>
                    <li>We'll send your new item within 3-5 business days</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Refund Process */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Process</h2>
              <div className="space-y-4 text-gray-600">
                <p>Once we receive your returned item, we'll inspect it and process your refund within 3-5 business days.</p>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Refund timeline:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Credit cards: 3-5 business days</li>
                    <li>PayPal: 1-2 business days</li>
                    <li>Store credit: Immediate</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-rose-50 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Need Help?</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about returns or exchanges, our customer service team is here to help.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-rose-500" />
                  <span className="text-gray-700">returns@boutique.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-rose-500" />
                  <span className="text-gray-700">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnPoliciesPage;