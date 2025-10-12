'use client';

import React, {useState} from "react";
import Navbar from "@/components/NavBar";
import Cards from "@/components/Cards";

const LandingPage: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage: "url('/final-project-react-bg.jpg')"
      }}
    >
      {/* Background overlay for readability */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm md:backdrop-blur-md"></div>

      {/* Content container */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-11/12 md:w-4/5 max-w-6xl gap-10 px-4 text-center md:text-left">
        {/* Left column */}
        <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            Conference Expense Planner
          </h1>
          <h2 className="text-sm md:text-xl">
            Plan Your Perfect Event with Ease
          </h2>

          <button
          onClick={() => setShowPopup(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition">
          Get Started
        </button>
        </div>

        {/* Popup Overlay */}
      {showPopup && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-md flex flex-col z-50">
          {/* Navbar at top */}
          <Navbar />

          {/* Scrollable content below */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* RoomCards */}
            <Cards/>
          </div>

        </div>
        )}
        {/* Right column */}
        <div className="md:w-1/2 flex justify-center">
          <p className="text-lg md:text-xl mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum excepturi perferendis autem provident. Assumenda ea nostrum ad ut? Numquam consequuntur voluptates sequi cupiditate dolore quisquam eum aspernatur, labore mollitia neque.

            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Delectus consectetur culpa libero reprehenderit quod eligendi, ratione eius voluptatum fugit dignissimos vitae eveniet omnis quos, aperiam necessitatibus assumenda magnam. Eveniet, placeat.
          </p>
        </div>
      </div>
    </div>
  );
};    

export default LandingPage; 
