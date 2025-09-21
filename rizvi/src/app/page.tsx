// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-yellow-50 px-6 py-12">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-yellow-700 mb-6">
        Elegant World of Jewellery
      </h1>

      {/* Description */}
      <p className="text-gray-700 text-center max-w-2xl mb-10">
        Jewellery sirf ek accessory nahi balki ek tradition aur identity ka hissa
        hai. Ye gold, silver, diamonds aur gemstones se banayi jati hai aur har
        culture mai apni unique importance rakhti hai.
      </p>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Gold Jewellery
          </h2>
          <p className="text-gray-600 text-sm">
            Gold jewellery sabse popular aur traditional hoti hai. Ye shaadiyon aur
            special occasions ke liye perfect hoti hai.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Diamond Jewellery
          </h2>
          <p className="text-gray-600 text-sm">
            Diamonds timeless beauty aur elegance ka symbol hain. Ye engagement aur
            luxury items mai sabse zyada use hotay hain.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Traditional Jewellery
          </h2>
          <p className="text-gray-600 text-sm">
            Har culture ki apni traditional jewellery hoti hai jo ek unique 
            identity aur history ko represent karti hai.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Home;