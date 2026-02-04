import React, { useContext, useState, useEffect } from "react";
import { Cartcontext } from "../App";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, decQuantity, incQuantity } = useContext(Cartcontext);
  const [shippingCost, setShippingCost] = useState(0);
  const [total, setTotal] = useState(0);
  

  const navigate = useNavigate();

  useEffect(() => {
    const calculateTotal = () => {
      const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      setTotal(cartTotal + shippingCost);
    };
    calculateTotal();
  }, [cart, shippingCost]);

  const handleCheckout = () => {
    navigate("/checkout", {
      state: { shippingCost, total,cartItems: cart }
    });
  };

  const handleShippingChange = (event) => {
    const cost = parseInt(event.target.value, 10);
    setShippingCost(cost);
  };

  return (
    <div className="p-4">
      {cart.length === 0 ? (
        <div className="flex justify-center items-center h-screen">
          <p className="text-2xl font-semibold text-red-800">No item added!</p>
        </div>
      ) : (
        <>
          <div className="flex flex-col items-center  gap-5 max-sm:mt-14 md:mt-16 lg:mt-16 ">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col lg:flex-row  sm:flex-row gap-4 shadow-lg border p-4 rounded-lg">
                <img className="w-36 h-36 sm:w-32 sm:h-32 border p-0 rounded-lg object-cover mr-16" src={item.image} alt={item.title} />
                <div className="flex flex-col  sm:flex-row w-full justify-between items-start sm:items-center">
                  <div>
                    <p className="text-base sm:text-lg gap-1 mr-14">{item.title}</p>
                    <p className="text-red-800 text-base sm:text-lg">ksh {item.price}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-2 sm:mt-0">
                    <button onClick={() => decQuantity(item)} className="bg-red-800 text-white rounded px-2 py-1 ml-8">-</button>
                    <span className="text-base">{item.quantity}</span>
                    <button onClick={() => incQuantity(item)} className="bg-red-800 text-white rounded px-2 py-1 ">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item)} className="bg-red-800 text-white rounded px-2 py-1 mt-2 sm:mt-0 ml-10">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <hr className="w-full sm:w-[80vw] mx-auto bg-black h-1 my-4" />

          <div className="py-4">
            <h4 className="text-red-800 underline text-xl sm:text-2xl text-center mb-2">Shipping Cost</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
              <label className="flex items-center justify-center gap-2">
                <input type="radio" name="shipping" value="10" checked={shippingCost === 10} onChange={handleShippingChange} />
                <span>To Mumias: ksh 10</span>
              </label>
              <label className="flex items-center justify-center gap-2">
                <input type="radio" name="shipping" value="250" checked={shippingCost === 250} onChange={handleShippingChange} />
                <span>To Mumias: ksh 250</span>
              </label>
              <label className="flex items-center justify-center gap-2">
                <input type="radio" name="shipping" value="800" checked={shippingCost === 800} onChange={handleShippingChange} />
                <span>To Mumias: ksh 800</span>
              </label>
            </div>
          </div>

          <div className="text-center py-4">
            <p className="text-xl sm:text-2xl text-red-800">Total Price: ksh {total}</p>
          </div>

          <div className="flex justify-center pt-3">
            <button onClick={handleCheckout} className="text-white bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg">
              Check out
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
