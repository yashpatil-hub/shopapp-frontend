import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { CartSlice } from "../redux/Slices/cartSlice";


const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const orderDetails = location.state?.orderDetails;

  useEffect(() => {
    if (orderDetails) {
      orderDetails.items.forEach((item) => {
        dispatch(CartSlice.actions.remove(item.id));
      });
    }
  }, [orderDetails, dispatch]);

  if (!orderDetails) {
    return (
      <div className="min-h-[80vh] flex flex-col justify-center items-center bg-gray-50">
        <svg
          className="w-24 h-24 text-gray-300 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h1 className="text-2xl font-bold text-gray-700 mb-2">No order found</h1>
        <button
          onClick={() => navigate("/")}
          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-bold mt-6 hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Animation */}
        <div className="text-center mb-8 animate-scale-in">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full mb-6 animate-bounce">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Order Placed Successfully! 🎉
          </h1>
          <p className="text-lg text-gray-600">
            Thank you for your purchase. Your order is being processed.
          </p>
        </div>

        {/* Order Number Card */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-2xl p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm mb-1">Order Number</p>
              <p className="text-2xl font-bold">{orderDetails.orderNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-purple-100 text-sm mb-1">Order Date</p>
              <p className="text-xl font-semibold">{orderDetails.orderDate}</p>
            </div>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              1
            </span>
            Order Summary
          </h2>

          <div className="space-y-4 mb-6">
            {orderDetails.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="w-20 h-20 bg-white rounded-lg p-2 flex-shrink-0">
                  <img
                    src={item.image} // Wrapped here
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800 truncate">{item.title}</p>
                  <p className="text-sm text-gray-500">{item.category}</p>
                </div>
                <p className="text-xl font-bold text-purple-600">${item.price}</p>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({orderDetails.items.length} items)</span>
              <span className="font-semibold">${orderDetails.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-semibold text-green-600">FREE</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span>
              <span className="font-semibold">${(orderDetails.totalAmount * 0.1).toFixed(2)}</span>
            </div>
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-800">Total Paid</span>
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                  ${(orderDetails.totalAmount * 1.1).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Information Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              2
            </span>
            Shipping Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Full Name</p>
              <p className="font-semibold text-gray-800">{orderDetails.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Email</p>
              <p className="font-semibold text-gray-800">{orderDetails.email}</p>
            </div>
            {orderDetails.phone && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="font-semibold text-gray-800">{orderDetails.phone}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-500 mb-1">Address</p>
              <p className="font-semibold text-gray-800">{orderDetails.address}</p>
            </div>
            {orderDetails.city && orderDetails.zipCode && (
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 mb-1">City & Zip Code</p>
                <p className="font-semibold text-gray-800">
                  {orderDetails.city}, {orderDetails.zipCode}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => window.print()}
            className="bg-white border-2 border-purple-600 text-purple-600 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300"
          >
            Print Receipt
          </button>
        </div>

        {/* Email Confirmation */}
        <div className="mt-8 text-center p-6 bg-blue-50 rounded-2xl">
          <svg
            className="w-12 h-12 text-blue-600 mx-auto mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <p className="text-blue-800 font-semibold">A confirmation email has been sent to</p>
          <p className="text-blue-600 font-bold text-lg">{orderDetails.email}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
