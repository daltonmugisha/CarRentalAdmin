import { FaBuilding, FaUserTie, FaRocket } from "react-icons/fa";

export default function NewExperience() {
  const features = [
    {
      title: "One-Stop Business & Investment Hub",
      description:
        "From registering companies to facilitating investment opportunities and legal compliance, we offer a centralized platform for all your business needs in Rwanda.",
      icon: <FaBuilding className="text-2xl text-[#57007B] mr-2" />
    },
    {
      title: "Tailored VIP & Executive Services",
      description:
        "Experience top-tier personalized services—from luxury accommodation and transport to concierge and relocation assistance, designed for elite clients and busy professionals.",
      icon: <FaUserTie className="text-2xl text-[#57007B] mr-2" />
    },
    {
      title: "Fast & Hassle-Free Process",
      description:
        "We streamline procedures to save you time—ensuring quick, efficient service for everything from business setup to travel arrangements.",
      icon: <FaRocket className="text-2xl text-[#57007B] mr-2" />
    }
  ];

  return (
    <div className="p-6 mt-10">
      {/* Title */}
      <h2 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent text-center mb-6">
        <span className="text-gray-700">What Makes</span> Us Different?
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-md p-6 rounded-xl text-center hover:shadow-xl transition"
          >
            <div className="flex items-center justify-center mb-3">
              {feature.icon}
              <h3 className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {feature.title}
              </h3>
            </div>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
