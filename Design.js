import React, { useState, useEffect, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import {  BsHeart, BsHeartFill } from "react-icons/bs"; // Added BsHeart and BsHeartFill
import { Wishlistcontext } from "../App"; // Import the Wishlist context
import { Cartcontext } from "../App";
import { FaShoppingCart } from "react-icons/fa";

const Design = ({ searchQuery }) => {
  const [data, setData] = useState([]);
  const { Category } = useParams();
  const { wishlist, toggleWishlist } = useContext(Wishlistcontext); // Access wishlist and toggle function
  const { addToCart } = useContext(Cartcontext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/getproducts');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [Category]);

  const filteredData = data.filter((item) => {
    const matchesCategory = Category === "all" || item.Category === Category;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {filteredData.length > 0 ? (
        filteredData.map((val) => {
          const mainImage = val.image_urls.length > 0 ? val.image_urls[0] : '/path/to/placeholder-image.jpg';
          const isInWishlist = wishlist.some((item) => item.id === val.id); // Check if item is in wishlist

          return (
            <div key={val.id} className="block shadow-lg hover:scale-105 transition duration-200 ease-in-out mt-0">
              <div className="border-10 border-gray-100 rounded-t-xl mt-0 relative h-40 sm:h-52">

                <Link to={`/product/${val.title}`} className="w-full h-full">
                  <img
                    className="w-full h-full object-cover rounded-t-xl"
                    src={mainImage}
                    alt={val.title}
                  />
                </Link>

                {/* Heart Icon for Wishlist */}
                <div
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent Link click
                    toggleWishlist({ ...val, image: mainImage }); // Toggle wishlist when heart icon is clicked
                  }}
                  className="absolute top-2 right-2 cursor-pointer text-red-600"
                >
                  {isInWishlist ? (
                    <BsHeartFill size={24} />
                  ) : (
                    <BsHeart size={24} />
                  )}
                </div>
              </div>

              {/* Link to Product Details */}
              <div className="bg-gray-200 px-2 py-0 rounded-b-sm">
                <h1 className="text-lg font-semibold max-lg:text-base truncate">
                  {val.title}
                </h1>
                <div className="flex items-center mt-0">
                  <span className="bg-green-500 text-white font-bold rounded px-1 text-sm">
                    {val.rating_rate}
                  </span>
                  <span className="ml-2 text-red-800 text-sm">({val.rating_count})</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="font-black text-red-800 text-lg">
                    ksh {val.price}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent Link click
                      addToCart({ ...val, image: mainImage }); // Add item to cart directly
                    }}
                    className="bg-red-800 transition duration-300 ease-in-out hover:text-red-800 hover:bg-white border-2 hover:border-red-800 text-white rounded px-2 py-1 flex items-center text-sm"
                  >
                    <div className="mr-2">
                      <FaShoppingCart />
                    </div>
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          );
        })
      ) : (
        <p>No products found for this category.</p>
      )}
    </>
  );
};

export default Design;
