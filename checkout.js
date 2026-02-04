import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import mpesalogo from "../assets/mpesalogo.png";

const CheckoutForm = () => {
  const location = useLocation();
  const { shippingCost, total,cart } = location.state || {};  // Retrieve shippingCost and total from the navigation state
  const [locationId] = useState(4);
  const [name, setName] = useState("");
  const [county, setCounty] = useState("");
  const [town, setTown] = useState("");
  const [deliveryno, setDeliveryno] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+254"); // Set default country code
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [editMode, setEditMode] = useState(true); // State to manage edit mode
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [checkoutId, setCheckoutId] = useState(null); // Track the checkout ID for polling

  const handleLocationSubmit = async (e) => {
    e.preventDefault();

    const locationData = {
      name,
      county,
      town,
      deliveryno,
    };

    try {
      const response = await fetch('http://127.0.0.1:5000/addlocation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();
      console.log("Location added:", data);

      if (response.ok) {
        setEditMode(false); // Disable edit mode after successful submission
      } else {
        console.error("Failed to add location:", data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleEditAddress = async (e) => {
    e.preventDefault();

    const locationData = {
      name,
      county,
      town,
      deliveryno,
    };

    try {
      const response = await fetch(`http://127.0.0.1:5000/updatelocation/${locationId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();
      console.log("Location updated:", data);

      if (response.ok) {
        setEditMode(true); 
      } else {
        console.error("Failed to update location:", data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const localPhoneNumber = phoneNumber.replace("+", "");

    try {
      setIsLoading(true);
      setPaymentStatus(null);
      // Calculate the correct amount only once
      const totalAmount = Math.floor(total);

      const response = await fetch(`http://127.0.0.1:5000/pay?amount=${totalAmount}&phone=${localPhoneNumber}`, {
        method: 'GET',
      });

      const data = await response.json();
      console.log("Payment response:", data);
      
      if (data.CheckoutRequestID) {
        setCheckoutId(data.CheckoutRequestID); // Save the checkout ID for polling
        pollPaymentStatus(data.CheckoutRequestID); // Start polling
      } else {
        setPaymentStatus("Payment Failed. Please try again.");
      }

      setIsLoading(false); // Stop loading after receiving the response
    } catch (error) {
      console.error("Error:", error);
      setIsLoading(false); // Stop loading in case of error
    }
  };

  const pollPaymentStatus = async (checkoutId) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`http://127.0.0.1:5000/payment-status?checkoutId=${checkoutId}`);
        const data = await response.json();

        if (data.ResultCode === 0) {
          clearInterval(interval); // Stop polling
          setPaymentStatus("Payment Successful!");
          sendOrderToDatabase(); // Send order details to the database
        } else if (data.ResultCode === 1) {
          clearInterval(interval); // Stop polling
          setPaymentStatus("Payment Failed. Please try again.");
        }
      } catch (error) {
        console.error("Error polling payment status:", error);
        clearInterval(interval); // Stop polling in case of error
      }
    }, 5000); // Poll every 5 seconds
  };

  const sendOrderToDatabase = async () => {
    const orderData = {
      
      total,
      cartItems: cart, // Include cart items in the order data
    };

    try {
      const response = await fetch('http://127.0.0.1:5000/myorders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();
      console.log("Order saved:", data);
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  return (
    <div className="flex flex-col items-center pt-10 space-y-6 sm:space-y-8">
      {/* Location Form */}
      <form onSubmit={handleLocationSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        {editMode ? ( // Render editable fields if in edit mode
          <>
            <h2 className="text-2xl font-bold mb-6">Delivery details:</h2>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-1" htmlFor="name">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-1" htmlFor="county">
                County <span className="text-red-500">*</span>
              </label>
              <input
                id="county"
                type="text"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-1" htmlFor="town">
                Town <span className="text-red-500">*</span>
              </label>
              <input
                id="town"
                type="text"
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-1" htmlFor="deliveryno">
                Delivery phone no: <span className="text-red-500">*</span>
              </label>
              <input
                id="deliveryno"
                type="text"
                value={deliveryno}
                onChange={(e) => setDeliveryno(e.target.value)}
                className="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline w-full sm:w-auto"
              >
                Save
              </button>
            </div>
          </>
        ) : (
          // Render location details if not in edit mode
          <>
            <h2 className="text-2xl font-bold mb-6">Delivery details:</h2>
             <div className="mb-4">
              <p className="text-lg font-light">
                Name: {name}
              </p>
            </div>

            <div className="mb-4">
              <p className="text-lg font-light">
                County: {county}
              </p>
            </div>
            <div className="mb-4">
              <p className="text-lg font-light">
                Town: {town}
              </p>
            </div>
            <div className="mb-4">
              <p className="text-lg font-light">
                Delivery phone no: {deliveryno}
              </p>
            </div>

            <button
              onClick={handleEditAddress}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline w-full sm:w-auto"
            >
              Change Address
            </button>
          </>
        )}
      </form>

      {/* Contact and Total Form */}
      <form onSubmit={handleContactSubmit} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-1" htmlFor="phoneNumber">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            id="phoneNumber"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="shadow appearance-none border rounded w-full py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="+254"
            required
          />
        </div>
        <div className="mb-4">
          <p className="text-lg font-bold">
            Total: ksh {Math.floor(total)}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-500 text-white font-bold py-1 px-2 rounded focus:outline-none focus:shadow-outline w-full sm:w-auto"
          >
            Pay Now
          </button>
          <div className="flex items-center ml-1 border-l border-gray-300 pl-1">
            <img
              src={mpesalogo}
              alt="M-Pesa Logo"
              className="w-14 h-14"
            />
          </div>
        </div>
      </form>

      {isLoading && (
        <div className="text-xl text-red-500 animate-blink mt-6">Processing...</div>
      )}

      {paymentStatus && (
        <div className={`mt-6 ${paymentStatus === "Payment Successful!" ? "text-green-500" : "text-red-500"}`}>
          {paymentStatus}
        </div>
      )}
    </div>
  );
};

export default CheckoutForm;
