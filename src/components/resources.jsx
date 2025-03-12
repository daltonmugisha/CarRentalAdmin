import { FaArrowRight } from "react-icons/fa";

const resources = [
  {
    id: 1,
    image: "../assets/images/comp.png",
    title: "How to Build a Scalable Application up to 1 Million Users on AWS",
  },
  {
    id: 2,
    image: "../assets/images/computer.png",
    title: "How to Build a Scalable Application up to 1 Million Users on AWS",
  },
  {
    id: 3,
    image: "../assets/images/comp.png",
    title: "How to Build a Scalable Application up to 1 Million Users on AWS",
  },
  {
    id: 4,
    image: "../assets/images/computer.png",
    title: "How to Build a Scalable Application up to 1 Million Users on AWS",
  },
  {
    id: 5,
    image: "../assets/images/comp.png",
    title: "How to Build a Scalable Application up to 1 Million Users on AWS",
  },
];

export default function FeaturedResources() {
  return (
    <section className="py-10 px-5">
      <div className="text-center mb-8">
        <h2 className="text-lg text-gray-500 uppercase">Featured</h2>
        <h1 className="text-3xl font-bold text-gray-900">Resources</h1>
        <div className="w-12 h-1 bg-purple-500 mx-auto mt-2"></div>
      </div>

      <div className="flex gap-6 overflow-x-auto hide-scrollbar">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="min-w-[250px] md:min-w-[300px] lg:min-w-[350px] bg-white shadow-md rounded-lg overflow-hidden"
          >
            <img
              src={resource.image}
              alt={resource.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {resource.title}
              </h3>
              <div className="mt-4 flex items-center text-purple-600 font-medium">
                <span>Read More</span>
                <FaArrowRight className="ml-2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
