import React from "react";
import { motion } from "framer-motion";

const aiFeatures = [
  {
    image: "../assets/images/rdb3.jfif",
    profile: "../assets/images/expert1.png",
    name: "Jean-Claude Habimana",
    title: "How to Start a Business in Rwanda as a Foreigner",
    description:
      "Discover the step-by-step process of setting up a business in Rwanda, from registration with RDB to understanding tax regulations and investment incentives.",
    highlight:
      "Rwanda offers a streamlined business registration process, allowing entrepreneurs to start operations within 24 hours.",
    link: "#",
  },
  {
    image: "../assets/images/trav.jpg",
    profile: "../assets/images/expert2.png",
    name: "Alice Uwimana",
    title: "Travel Tips for First-Time Visitors to Rwanda",
    description:
      "Explore essential travel tips, from visa requirements to cultural etiquette, must-visit destinations, and the best times to visit Rwanda.",
    highlight:
      "Rwanda is one of the safest travel destinations in Africa, offering breathtaking landscapes and a welcoming culture.",
    link: "#",
  },
  {
    image: "../assets/images/esteta.jfif",
    profile: "../assets/images/expert3.png",
    name: "David Nkurunziza",
    title: "Top Investment Opportunities in Rwanda",
    description:
      "Uncover Rwanda’s most promising investment sectors, including real estate, agriculture, ICT, and tourism, with insights on potential returns and government support.",
    highlight:
      "Rwanda's economic growth and investor-friendly policies make it a top choice for foreign investments in Africa.",
    link: "#",
  },
];

const AiSolutions = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-6">
      <div className="w-20 h-1 bg-gradient-to-r from-[#57007B] to-[#F76680] mx-auto mt-2 mb-5"></div>
      <h2 className="text-gray-700 text-3xl font-bold text-center mb-6">
        Explore Rwanda with <span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
          Bonet Elite Service
        </span>
      </h2>
      <div className="space-y-10">
        {aiFeatures.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className={`flex flex-col md:flex-row items-center gap-6 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={feature.image}
              alt={feature.title}
              className="w-full md:w-1/2 h-70 rounded-lg object-cover"
            />
            <div className="md:w-1/2 text-center md:text-left">
              <h4 className="font-semibold mb-2 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent" style={{ fontSize: "20px" }}>
                {feature.title}
              </h4>
              <p className="text-[#2D3748] mb-2" style={{ fontSize: "14px" }}>
                {feature.description}
              </p>
              <div className="flex items-start gap-3 mt-4">
                <div className="w-1 h-full bg-gradient-to-b from-[#57007B] to-[#F76680]"></div>
                <p className="italic text-gray-600 bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent" style={{ fontSize: "13px" }}>
                  "{feature.highlight}"
                </p>
              </div>
              <a href={feature.link} className="bg-gradient-to-b from-[#57007B] to-[#F76680] bg-clip-text text-transparent font-semibold hover:underline mt-4 inline-block">
                Learn more →
              </a>
              <div className="mt-4 flex items-center gap-3">
                <img src={feature.profile} alt={feature.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-gray-700 font-medium">{feature.name}</p>
                  <span className="text-gray-500 text-sm">Rwanda Expert</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AiSolutions;
