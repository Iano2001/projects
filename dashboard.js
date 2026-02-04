import React from 'react';
import { FaBoxOpen, FaShoppingCart, FaEnvelope, FaChartLine, FaSignOutAlt, FaTrashAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="text-center font-bold italic underline text-2xl my-4">
        Admin Dashboard
      </div>
      <nav className="bg-white p-4 flex justify-around items-center shadow">
        <Tab icon={<FaBoxOpen />} label="Create Product" color="bg-red-500" hoverColor="hover:bg-red-600" link="/createproduct" />
        <Tab icon={<FaShoppingCart />} label="Orders" color="bg-orange-500" hoverColor="hover:bg-orange-600" link="/orders" />
        <Tab icon={<FaEnvelope />} label="Incoming Messages" color="bg-blue-500" hoverColor="hover:bg-blue-600" link="/incomingmessage" />
        <Tab icon={<FaChartLine />} label="Total Sales" color="bg-green-500" hoverColor="hover:bg-green-600" link="/totalsales" />
        <Tab icon={<FaTrashAlt />} label="Delete Product" color="bg-pink-500" hoverColor="hover:bg-pink-600" link="/deleteproduct" />
      </nav>
      <div className="flex-grow p-4">   
        {/* Add the content for each tab here */}
      </div>
      <div className="p-4 absolute bottom-0 right-0">
        <Tab icon={<FaSignOutAlt />} label="Log Out" color="bg-purple-500" hoverColor="hover:bg-purple-600" link="/" />
      </div>
    </div>
  );
};

const Tab = ({ icon, label, color, hoverColor, link }) => (
  <Link to={link} className={`flex items-center space-x-2 text-white cursor-pointer ${color} ${hoverColor} p-2 rounded`}>
    {icon}
    <span>{label}</span>
  </Link>
);

export default Dashboard;
