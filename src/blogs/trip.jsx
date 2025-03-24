import React from "react";

const travelSpots = [
  {
    title: "Volcanoes National Park",
    image: "../assets/images/vol.jpg", 
    description:
      "Home to Rwanda’s famous mountain gorillas, this park offers breathtaking landscapes and a unique wildlife experience. Visitors can embark on guided gorilla trekking expeditions, where they can witness these majestic primates in their natural habitat. The park is also home to golden monkeys, lush bamboo forests, and stunning volcanic scenery. It is a paradise for eco-tourists, photographers, and wildlife enthusiasts who wish to explore one of the last remaining mountain gorilla sanctuaries on Earth.",
  },
  {
    title: "Nyungwe National Park",
    image: "../assets/images/nyu.jpeg", 
    description:
      "A vast montane rainforest, Nyungwe is one of Africa’s oldest rainforests, teeming with biodiversity. The park boasts a rich ecosystem filled with over 1,000 plant species, 13 primate species including chimpanzees, and more than 300 bird species, making it a haven for birdwatchers. One of its highlights is the famous Canopy Walkway, a suspension bridge hanging 60 meters above the forest floor, offering breathtaking views of the lush greenery and diverse wildlife below. Visitors can also enjoy hiking trails that lead to beautiful waterfalls and scenic viewpoints.",
  },
  {
    title: "Akagera National Park",
    image: "../assets/images/k3.jpg", 
    description:
      "This savannah park is home to the Big Five—lions, leopards, elephants, buffalo, and rhinos—offering an authentic African safari experience. Unlike other Rwandan parks, Akagera is characterized by wide open plains, woodlands, lakes, and wetlands, creating a diverse and beautiful landscape. Boat safaris on Lake Ihema allow visitors to see hippos, crocodiles, and numerous waterbirds up close. The park has undergone extensive conservation efforts, successfully reintroducing lions and rhinos, making it a must-visit destination for wildlife lovers.",
  },
  {
    title: "Kigali Genocide Memorial",
    image: "../assets/images/gen.jpeg", 
    description:
      "A place of remembrance and education, this memorial honors the victims of the 1994 Genocide against the Tutsi, providing deep insights into Rwanda’s history and resilience. The site features exhibits that detail the events leading up to the genocide, the horrors that unfolded, and the efforts of Rwandans to rebuild their nation. Visitors can pay their respects at the mass graves and learn about personal survivor testimonies, fostering a deeper understanding of Rwanda’s journey towards reconciliation and peace.",
  },
  {
    title: "Lake Kivu",
    image: "../assets/images/kiv.jpg", 
    description:
      "One of Africa’s Great Lakes, Lake Kivu offers stunning views, relaxing boat rides, and vibrant lakeside towns such as Gisenyi, Kibuye, and Cyangugu. The lake's crystal-clear waters are free of dangerous wildlife, making it perfect for swimming, kayaking, and fishing. Visitors can explore coffee plantations nearby, take a sunset cruise, or simply relax on the shores while enjoying the breathtaking landscape. With its warm and welcoming atmosphere, Lake Kivu is an ideal retreat for those looking to unwind and enjoy nature.",
  },
  {
    title: "King’s Palace Museum (Rukari)",
    image: "../assets/images/k2.webp", 
    description:
      "This historical site in Nyanza showcases Rwanda’s royal heritage, featuring a reconstructed traditional palace with thatched-roof architecture. Visitors can learn about the history of Rwanda’s monarchy, the customs and traditions of past kings, and see the Inyambo (sacred long-horned cattle), which were traditionally groomed for royal ceremonies. The museum provides fascinating insights into pre-colonial Rwanda, offering a unique cultural experience that highlights the nation’s rich history and legacy.",
  },
];

const TravelTips = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-6">
        Travel Tips for First-Time Visitors
      </h2>
      <div className="space-y-8">
        {travelSpots.map((spot, index) => (
          <div key={index} className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-full md:w-1/2 h-56 bg-gray-300 rounded-lg flex items-center justify-center">
              {spot.image ? (
                <img src={spot.image} alt={spot.title} className="w-full h-full object-cover rounded-lg" />
              ) : (
                <span className="text-gray-500">[Your Image Here]</span>
              )}
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {spot.title}
              </h3>
              <p className="text-gray-700 mt-2">{spot.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelTips;
