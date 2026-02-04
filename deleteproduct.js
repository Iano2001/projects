import React, { useState, useEffect } from "react";
import { BsArrowsFullscreen } from "react-icons/bs";
import axios from "axios";

const DeleteProduct = ({ selectedCategory }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/getproductsdelete');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/deleteproduct/${productId}`);
      setData(data.filter((item) => item.id !== productId));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const filteredData = data.filter((item) => {
    return selectedCategory === "all" || item.category === selectedCategory;
  });

  return (
    <>
  
      {filteredData.map((val) => {
        const mainImage = val.image_urls.length > 0 ? val.image_urls[0] : '/path/to/placeholder-image.jpg';

        return (
          <div key={val.id} className="block shadow-lg hover:scale-105 transition duration-200 ease-in-out">
            <div className="border-2 border-gray-100 rounded-t-xl">
              <img
                className="w-[20vw] h-[30vh] max-sm:w-[50vw] max-sm:h-[50vh] mx-auto pt-2"
                src={mainImage}
                alt={val.title}
              />
            </div>

            <div className="bg-gray-200 px-8 py-2 rounded-b-sm">
              <h1 className="h-[17vh] max-sm:h-[20vh] max-sm:text-lg font-semibold max-lg:text-base text-lg">
                {val.title}
              </h1>
              <div>
                <span className="bg-green-500 text-white font-bold rounded px-1">
                  {val.rating_rate}
                </span>
                <span className="ml-2 text-red-800">({val.rating_count})</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-black text-red-800 text-lg">
                  ksh {val.price}
                </span>
                <span className="bg-red-800 transition duration-300 ease-in-out hover:text-red-800 hover:bg-white border-2 hover:border-red-800 max-sm:text-lg text-white rounded px-2 py-1 flex items-center">
                  <div className="mr-2">
                    <BsArrowsFullscreen />
                  </div>
                  More Detail
                </span>
                <button
                  onClick={() => handleDelete(val.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default DeleteProduct;
