import React from "react";

const teamSections = [
  {
    image: "../assets/images/mobille.png",
    name: "Joseph Simpkins",
    title: "Build the right team to scale",
    description:
      "Finding the right talent is never easy. When you hire the best talent that suits your needs, tackle key problems, and scale with the right team members, you ensure success.",
    highlight: "Our delivery model helps you cut costs and deliver with higher impact.",
    link: "#",
  },
  {
    image: "../assets/images/mobill.png",
    name: "Jonathan Richardson",
    title: "Build the right team to scale",
    description:
      "Finding the right talent is never easy. When you hire the best talent that suits your needs, tackle key problems, and scale with the right team members, you ensure success.",
    highlight: "Our delivery model helps you cut costs and deliver with higher impact.",
    link: "#",
  },
  {
    image: "../assets/images/mob.png",
    name: "Jessica Anderson",
    title: "Build the right team to scale",
    description:
      "Finding the right talent is never easy. When you hire the best talent that suits your needs, tackle key problems, and scale with the right team members, you ensure success.",
    highlight: "Our delivery model helps you cut costs and deliver with higher impact.",
    link: "#",
  },
];

const GreatSoftware = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-center text-xl font-semibold mb-2 text-gray-800">Way of building</h2>
      <h3 className="text-center text-3xl font-bold mb-6 text-gray-800">Great Software</h3>
      <div className="space-y-10">
        {teamSections.map((section, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-6 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
          >
            <img
              src={section.image}
              alt={section.title}
              className="w-full md:w-1/2 rounded-lg object-cover"
            />
            <div className="md:w-1/2 text-center md:text-left">
              <h4 className="text-xl font-bold text-gray-800 mb-2">{section.title}</h4>
              <p className="text-gray-600 mb-2">{section.description}</p>
              <p className="text-pink-600 font-semibold mb-4">{section.highlight}</p>
              <a href={section.link} className="text-pink-600 font-semibold hover:underline">Learn more →</a>
              <p className="text-gray-500 mt-2">— {section.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GreatSoftware;
