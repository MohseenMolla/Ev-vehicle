import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './assets/Components/Navbar.jsx';
import Background from './assets/Components/Background.jsx';
import Background2 from './assets/Components/Background2.jsx';
import Background3 from './assets/Components/Background3.jsx';
import Explore from './assets/Components/Explore.jsx';
import Feature from './assets/Components/Feature.jsx';
import { Link } from "react-router-dom";



const App = () => {
  return (
    <Router>
       <div className=""
        > <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="/video1.mp4"  // <-- put your video path here
        autoPlay
        loop
        muted
        
      />
         {/* Centered text */}
      <div className="absolute inset-0 flex flex-col text-white mt-[30vh] ml-[10vh] px-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
          Give in to <br /> Your passions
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
          <button className="text-[90px] font-bold text-white hover:text-red-500 transition">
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
      </div>
      <Navbar />
      <Routes>
       
       <Route path='/background' element={<Background />} />
        <Route path='/background2' element={<Background2 />} />
        <Route path='/background3' element={<Background3 />} />
        <Route path='/explore' element={<Explore />} />
        <Route path='/feature' element={<Feature />} />

      </Routes>
    </Router>
  )
}

export default App

