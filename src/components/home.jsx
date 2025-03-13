import React from "react";

const Home = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 py-16 max-w-7xl mx-auto">
      {/* Left Section - Text Content (Moves to top on small screens) */}
      <div className="w-full lg:w-1/2 space-y-5 text-left">
        <h1 className="text-4xl sm:text-5xl text-black font-bold ml-0 lg:ml-12">
          Bonet
          <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-bold">
            Concierge
          </span>
          <br />
          <span className="font-bold">Services</span>
        </h1>

        <p className="text-gray-600 text-lg max-w-[500px] ml-0 lg:ml-12">
          Experience booking and scheduling effortless with AI-powered assistance while you focus on what matters most.
        </p>

        <button className="ml-0 lg:ml-12 bg-gradient-to-r from-[#6675F7] to-[#57007B] text-white px-6 py-3 rounded-lg text-lg font-medium transition-transform transform hover:scale-105">
          Let's get started!
        </button>
      </div>

      {/* Right Section - Image (Moves below text on small screens) */}
      <div className="w-full lg:w-1/2 flex justify-center mt-10 lg:mt-0">
        <img
          src="/assets/images/home.png"
          alt="Illustration"
          className="w-full max-w-lg"
        />
      </div>
    </section>
  );
};

export default Home;
