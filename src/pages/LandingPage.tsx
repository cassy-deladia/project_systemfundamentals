import React from "react";
import Link from "next/link";

const LandingPage: React.FC = () => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-white text-center"
      style={{
        backgroundImage: "url('/final-project-react-bg.jpg')"
      }}
    >
      {/* Background overlay for readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">VenueReserve</h1>

        <p className="text-lg md:text-xl mb-8">
          Discover the perfect space for your events and meetings. From small
          rooms to grand halls, VenueReserve makes booking simple, fast, and
          stress-free.
        </p>

        <Link
          href="/rooms"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};    

export default LandingPage; 
