// Payment.jsx
import React from "react";
import { useLocation } from "react-router-dom";

const Payment = () => {
  const location = useLocation();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const courseData = location.state; // This gets the course data you passed via navigate
  console.log(courseData);
  const handlePayment = async () => {
    try {
      // Step 1: Create order with course ID
      const token = localStorage.getItem("token");
      const orderResponse = await fetch(
        `${API_BASE_URL}/api/user/purchase`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            courseId: courseData._id, // Send the course ID to backend
          }),
        }
      );

      const orderData = await orderResponse.json();

      console.log("Order Response:", orderData); // Debug log

      if (!orderData.success) {
        if (orderData.message === "Course already purchased") {
          alert(
            "You have already purchased this course! Redirecting to your enrolled courses..."
          );
          window.location.href = "/dashboard/student"; // or wherever you show enrolled courses
          return;
        }
        alert(
          "Error creating order: " +
            (orderData.error || orderData.message || "Unknown error")
        );
        return;
      }

      // Step 2: Initialize Razorpay checkout
      const options = {
        key: orderData.keyId, // Your Razorpay Key ID from backend
        amount: orderData.order.amount, // Amount in paise
        currency: orderData.order.currency,
        name: "Spoken English LMS",
        description: `Purchase ${courseData.courseTitle || courseData.title}`,
        order_id: orderData.order.id, // Order ID from backend
        handler: async function (response) {
          // Step 3: Verify payment on backend
          try {
            const token = localStorage.getItem("token");
            const verifyResponse = await fetch(
              `${API_BASE_URL}/api/user/purchase/verify`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              }
            );

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              alert("Payment successful! You are now enrolled in the course.");
              // Redirect to course or dashboard
              window.location.href =
                orderData.callbackUrl || "/dashboard/student";
            } else {
              alert("Payment verification failed: " + verifyData.error);
            }
          } catch (error) {
            console.error("Verification error:", error);
            alert("Error verifying payment");
          }
        },
        prefill: {
          name: "User Name", // You can get this from user context/state
          email: "user@example.com", // You can get this from user context/state
          contact: "9876543210", // You can get this from user context/state
        },
        theme: {
          color: "#3399cc",
        },
        modal: {
          ondismiss: function () {
            console.log("Payment modal closed");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Error initiating payment");
    }
  };

  // Handle case where no course data is passed
  if (!courseData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              ></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            No Course Selected
          </h2>
          <p className="text-gray-600 mb-6">
            Please go back and select a course to continue with your purchase.
          </p>
          <button
            onClick={() => window.history.back()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const finalPrice = (
    courseData.coursePrice -
    (courseData.discount * courseData.coursePrice) / 100
  ).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Complete Your Purchase
          </h1>
          <p className="text-gray-600">
            You're one step away from starting your learning journey
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
          {/* Course Preview Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-md w-full flex flex-col h-full">
            {/* Course Image */}
            <div className="relative">
              <img
                src={courseData.courseThumbnail}
                alt={courseData.courseTitle}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Course Info */}
            <div className="p-6 flex-1 flex flex-col">
              <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                {courseData.courseTitle}
              </h2>

              <p className="text-gray-600 text-sm mb-4 flex-1">
                {courseData.courseDescription}
              </p>

              {/* Instructor */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100 mt-auto">
                <img
                  src={courseData.educator.imageUrl}
                  alt={courseData.educator.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-100"
                />
                <div>
                  <p className="text-sm text-gray-500">Instructor</p>
                  <p className="font-medium text-gray-800">
                    {courseData.educator.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full flex flex-col h-full">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Payment Summary
              </h2>
              <p className="text-gray-600">Review your order details</p>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Course Price</span>
                <span className="font-medium">₹{courseData.coursePrice}</span>
              </div>

              {courseData.discount > 0 && (
                <>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">
                      Discount ({courseData.discount}%)
                    </span>
                    <span className="text-green-600 font-medium">
                      -₹
                      {(
                        (courseData.discount * courseData.coursePrice) /
                        100
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-gray-200"></div>
                </>
              )}

              <div className="flex justify-between items-center py-2">
                <span className="text-lg font-semibold text-gray-800">
                  Total Amount
                </span>
                <span className="text-2xl font-bold text-blue-600">
                  ₹{finalPrice}
                </span>
              </div>
            </div>

            {/* Payment Features */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <span className="text-sm font-medium text-gray-700">
                  Instant Access
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <span className="text-sm font-medium text-gray-700">
                  Lifetime Access
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                <span className="text-sm font-medium text-gray-700">
                  Certificate on Completion
                </span>
              </div>
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePayment}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl mt-auto"
            >
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 0h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  ></path>
                </svg>
                Pay ₹{finalPrice} Now
              </div>
            </button>

            {/* Security Note */}
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                ></path>
              </svg>
              Secured by Razorpay
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
