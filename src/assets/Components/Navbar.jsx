import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BiAlignMiddle } from "react-icons/bi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0 w-full z-20">
 

      <nav className="flex items-center justify-between px-6 py-4 ml-[10%] mr-[10%]     bg-transparent">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">My-EV</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
            <Link to="/"> <li className="hover:text-blue-400 transition">Home</li></Link>
          <Link to="/explore"> <li className="hover:text-blue-400 transition">Explore</li></Link>
          <li className="hover:text-blue-400 transition">About</li>
          <li className="hover:text-blue-400 transition">Contact</li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!isOpen)}
          className="md:hidden text-white text-3xl focus:outline-none"
        >
          {isOpen ? <IoClose /> : <BiAlignMiddle />}
        </button>
      </nav>

      {/* Mobile Menu (Animated) */}
      <div
        className={`md:hidden bg-black/90 text-white overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center space-y-4 py-4 text-lg">
          <Link to="/"> <li className="hover:text-blue-400 transition">Home</li></Link>
          <Link to="/explore"> <li className="hover:text-blue-400 transition">Explore</li></Link>
         
          <li className="hover:text-blue-400 transition">About</li>
          <li className="hover:text-blue-400 transition">Contact</li>
        </ul>
      </div>

     
     
    </div>
  );
};

export default Navbar;
