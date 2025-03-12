import React from "react";

const caseStudies = [
  {
    image: "../assets/images/mobille.png",
    title: "Website Design for SCFC Canada",
    description:
      "Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry.",
    link: "#",
    bgColor: "bg-blue-100",
  },
  {
    image: "../assets/images/mobill.png",
    title: "Website Design for SCFC Canada",
    description:
      "Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry.",
    link: "#",
    bgColor: "bg-green-100",
  },
  {
    image: "../assets/images/mob.png",
    title: "Website Design for SCFC Canada",
    description:
      "Born out of a vision, a single-minded objective that puts service before anything else, Swift Clearance and Forwarding Corp. surging forth to deliver the best services in the shipping and logistics scenario. Its meteoric rise stems out of a solid foundation. The management boasts of over 20 years of rich and varied experience in the shipping and freight forwarding industry.",
    link: "#",
    bgColor: "bg-pink-100",
  },
];

const CaseStudies = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-6">
      <h2 className="text-center text-3xl font-semibold mb-6">
        Our recent <span className="font-bold">Case studies</span>
      </h2>
      <div className="space-y-6">
        {caseStudies.map((study, index) => (
          <div key={index} className={`p-6 rounded-lg ${study.bgColor} flex flex-col md:flex-row items-center`}> 
            <img
              src={study.image}
              alt={study.title}
              className="w-full md:w-1/3 rounded-lg object-cover mb-4 md:mb-0"
            />
            <div className="md:ml-6 text-center md:text-left">
              <h3 className="text-xl font-semibold mb-2">{study.title}</h3>
              <p className="text-gray-600 mb-4">{study.description}</p>
              <a href={study.link} className="text-pink-600 font-semibold hover:underline">Read more →</a>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-6">
        <a href="#" className="text-pink-600 font-semibold hover:underline">
          Read more case studies →
        </a>
      </div>
    </section>
  );
};

export default CaseStudies;
