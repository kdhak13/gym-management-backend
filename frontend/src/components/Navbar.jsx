import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-6 bg-gray-900 text-white fixed w-full z-50">
      <div className="text-2xl font-bold">GymApp</div>
      <ul className="hidden md:flex space-x-6">
        <li className="hover:text-red-500 cursor-pointer">Home</li>
        <li className="hover:text-red-500 cursor-pointer">About</li>
        <li className="hover:text-red-500 cursor-pointer">Programs</li>
        <li className="hover:text-red-500 cursor-pointer">Trainers</li>
        <li className="hover:text-red-500 cursor-pointer">Contact</li>
      </ul>
      <button className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
        Sign Up
      </button>
    </nav>
  );
};

export default Navbar;
