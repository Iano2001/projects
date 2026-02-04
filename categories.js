import React from "react";
import { useNavigate } from "react-router-dom";
import all from "../assets/all.jpg";
import shoes from "../assets/shoes.jpg";
import electronics from "../assets/electronics.jpg";
import clothes from "../assets/clothes.jpg";
import phones from "../assets/phones.jpg";

const categories = [
  { name: "all", img: all },
  { name: "shoes", img: shoes },
  { name: "electronics", img: electronics },
  { name: "clothes", img: clothes },
  { name: "phones", img: phones },
];

const Categories = ({ selectedCategory, setSelectedCategory }) => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate(`/showbycategory/${category}`);
  };

  return (
    <div className="w-full bg-gray-100 py-6 border-t border-gray-300 mt-14">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category) => (
            <div
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className={`flex flex-col items-center cursor-pointer transition duration-300 ease-in-out ${
                selectedCategory === category.name ? "text-blue-700" : "text-gray-800 hover:text-blue-700"
              }`}
            >
              <div
                className={`p-4 rounded-lg shadow-md w-full flex flex-col items-center ${
                  selectedCategory === category.name ? "bg-blue-100" : "bg-white hover:bg-blue-50"
                }`}
              >
                <img
                  src={category.img}
                  alt={category.name}
                  className="w-24 h-24 object-cover rounded-lg mb-2"
                />
                <span className="text-sm font-semibold">
                  {category.name.charAt(0).toUpperCase() + category.name.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
