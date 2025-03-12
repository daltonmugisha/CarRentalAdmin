import React from "react";

const TrustedCompanies = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
      {/* Text Section */}
      <div>
        <h2 className="text-3xl font-semibold mb-4 text-red-700">
          Leading companies trust us <br />
          <span className="font-bold">to develop software</span>
        </h2>
        <p className="text-gray-600 mb-4">
          We <span className="text-pink-500">add development capacity</span> to tech teams. Our value isn’t limited
          to building teams but is equally distributed across the project lifecycle. We are a custom software
          development company that guarantees the successful delivery of your project.
        </p>
        <a href="#" className="text-pink-600 font-medium flex items-center hover:underline">
          See more informations <span className="ml-2">→</span>
        </a>
      </div>
      
      {/* Image Section */}
      <div className="w-full max-w-2xl mx-auto overflow-hidden rounded-2xl shadow-lg">
      <video autoPlay muted loop className="w-full h-auto">
        <source src="../assets/images/vd.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>

    </section>
  );
};

export default TrustedCompanies;
