import React from "react";
import Navbar from "./Navbar";
import {Link} from "react-router-dom"

const Background = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/image1.png')" }}
    >
      {/* Navbar over background */}
      <Navbar />

      {/* Centered text */}
      <div className="absolute inset-0 flex flex-col text-white mt-[30vh] ml-[10vh] px-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
          indulge  <br /> Your passions
        </h1>
         <div className="flex space-x-5 mt-5 gap-3">
                 <Link to="/feature">
                   <button className="flex bg-amber-50 hover text-black items-center p-1 px-4 rounded-3xl ">Explore The feature <img className="w-15 pl-3" src="arrow_btn.png" alt="" /></button>
                 </Link>
                </div>
        
      </div>
       {/* Dot Buttons (Page Links) */}
      <div className="flex justify-center lg:mt-[30%] md:mt-[35%] mt-[55%] ml-[10%] space-x-10 fixed">
        <Link to="/background">
          <button className="text-[90px] font-bold text-red-500 transition">
            .
          </button>
        </Link>
        <Link to="/background2">
          <button className="text-[90px] font-bold text-white hover:text-red-500 transition">
            .
          </button>
        </Link>
        <Link to="/background3">
          <button className="text-[90px] font-bold text-white hover:text-red-500 transition">
            .
          </button>
        </Link>
      </div>
      
      
      
      

      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10"></div>
      
    </div>
  );
};

export default Background;
