import React from "react";

const HowDevelopmentWorks = () => {
  const steps = [
    {
      id: "#1",
      title: "Assemble the right team",
      description:
        "We handle all aspects of vetting and choosing the right team so that you don’t have the time, expertise, or desire to do.",
    },
    {
      id: "#2",
      title: "Sprint planning",
      description:
        "Sprint roadmap is a collective planning effort. Team members collaborate to clarify items and ensure shared understanding.",
    },
    {
      id: "#3",
      title: "Tech architecture",
      description:
        "We break monolithic apps into microservices. Decoupling the code allows teams to move faster and more independently.",
    },
    {
      id: "#4",
      title: "Standups & weekly demos",
      description:
        "Standups, weekly demos, and weekly reviews make sure everyone is on the same page and can raise their concerns.",
    },
    {
      id: "#5",
      title: "Code reviews",
      description:
        "Code reviews before release help detect issues like memory leaks, file leaks, performance signs, and general bad smells.",
    },
    {
      id: "#6",
      title: "Iterative delivery",
      description:
        "We divide the implementation process into several checkpoints rather than a single deadline.",
    },
  ];

  return (
    <div className="bg-white py-16 px-6 text-center">
      <h2 className="text-lg text-gray-600">How development</h2>
      <h1 className="text-2xl font-bold text-gray-900">
        through Alcaline works
      </h1>
      <div className="relative mt-12 max-w-4xl mx-auto">
        <div className="absolute left-1/2 top-8 w-1 h-full bg-gray-300 transform -translate-x-1/2"></div>
        <div className="grid grid-cols-3 gap-6 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative bg-white p-4 shadow-md rounded-md border-t-4 ${
                index % 2 === 0 ? "border-pink-500" : "border-purple-500"
              }`}
            >
              <h3 className="font-bold text-gray-800">
                <span className="text-pink-500">{step.id} </span>
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowDevelopmentWorks;
