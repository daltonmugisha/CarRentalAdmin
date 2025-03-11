import React from "react";


const Home = () => {
  return (
    <section className="flex items-center justify-between px-10 py-16 max-w-7xl mx-auto">
      {/* Left Section - Text Content */}
      <div className="w-1/2 space-y-5 text-left">
        <h1 className="text-5xl text-black text-left ml-12 mt-10 mb-10">
          Great <span className="text-[#B45FFF]">Product</span> is
          <br /> <span className="font-bold">built by great</span>
          <span className="text-[#B45FFF] font-bold"> teams</span>
        </h1>
        <p className="text-gray-600 text-lg text-left ml-12 max-w-[500px] mb-10">
          We help build and manage a team of world-class developers
          to bring your vision to life.
        </p>
        <button className="ml-12 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-3 rounded-lg text-lg font-medium transition-transform transform hover:scale-105">
          Let's get started!
        </button>
      </div>
      
      {/* Right Section - Image */}
      <div className="w-1/2 flex justify-center">
        <img
          src="/assets/images/home.png" alt="Illustration"className="w-full max-w-lg"
        />
      </div>
    </section>
  );
};

export default Home;