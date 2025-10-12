import React from "react";

const LandingPage: React.FC = () => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage: "url('/final-project-react-bg.jpg')"
      }}
    >
      {/* Background overlay for readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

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
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition">
            Get Started
          </button>
        </div>

        {/* Right column (optional for image, logo, or extra text) */}
        <div className="md:w-1/2 flex justify-center">
          <p className="text-lg md:text-xl mb-8">
            Discover the perfect space for your events and meetings. From small
            rooms to grand halls, VenueReserve makes booking simple, fast, and
            stress-free.
          </p>
        </div>
      </div>
    </div>
  );
};    

export default LandingPage; 
