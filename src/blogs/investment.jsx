const InvestmentOpportunities = () => {
    const blogs = [
      {
        title: "MANUFACTURING",
        description: "The Rwanda industrial policy aims at increasing domestic production, improving export competitiveness and creating an enabling environment for industrialisation. The manufacturing sector is currently dominated by construction materials manufacturing and agro-processing subsectors, mainly due to local availability of raw materials and the booming construction sector.",
        keyPoints: [
          "Construction materials",
          "Pharmaceutical drugs",
          "Textiles",
          "Leather processing",
          "Soaps and detergents",
          "Fertilisers"
        ],
        image: "../assets/images/manu.jpg"
      },
      {
        title: "AGRICULTURE",
        description: "Rwanda's agriculture sector plays a vital role in the economy, contributing significantly to employment and GDP. The government is focused on modernizing agriculture through mechanization, irrigation, and value addition.",
        keyPoints: [
          "Agribusiness and agro-processing",
          "Horticulture (fruits and vegetables)",
          "Livestock farming and dairy production",
          "Coffee and tea processing",
          "Organic farming"
        ],
        image: "../assets/images/agri.jpg"
      },
      {
        title: "ENERGY",
        description: "The Rwandan government aims to increase electricity access and encourage renewable energy investments. Hydropower, solar energy, and methane gas extraction are key focus areas.",
        keyPoints: [
          "Hydropower projects",
          "Solar and wind energy farms",
          "Biomass and biogas production",
          "Off-grid energy solutions"
        ],
        image: "../assets/images/energey.jpg"
      },
      {
        title: "TOURISM",
        description: "Rwanda is a top tourism destination in Africa, known for its mountain gorillas, national parks, and cultural heritage. The government actively promotes sustainable tourism and eco-lodges.",
        keyPoints: [
          "Eco-tourism and conservation projects",
          "Luxury hotels and lodges",
          "Adventure and cultural tourism",
          "Conference and business tourism"
        ],
        image: "../assets/images/tourisim.jpg"
      },
      {
        title: "ICT (INFORMATION AND COMMUNICATION TECHNOLOGY)",
        description: "Rwanda has established itself as an ICT hub in Africa, with the government promoting a digital economy through various initiatives. The ICT sector presents vast investment potential.",
        keyPoints: [
          "Tech startups and innovation hubs",
          "Software and app development",
          "E-commerce platforms",
          "Cybersecurity solutions"
        ],
        image: "../assets/images/ict.jpg"
      },
      {
        title: "REAL ESTATE & CONSTRUCTION",
        description: "With rapid urbanization, Rwanda has a growing demand for modern infrastructure, residential housing, and commercial properties.",
        keyPoints: [
          "Affordable housing projects",
          "Commercial real estate development",
          "Smart cities and urban planning",
          "Green building initiatives"
        ],
        image: "../assets/images/real.jpg"
      },
      {
        title: "INFRASTRUCTURE",
        description: "Rwanda is investing heavily in infrastructure development to support economic growth and regional integration. The government is promoting public-private partnerships to accelerate infrastructure projects.",
        keyPoints: [
          "Road and bridge construction",
          "Railway development",
          "Smart transport solutions",
          "Water and sanitation projects"
        ],
        image: "../assets/images/est.jpg"
      },
      {
        title: "MINING",
        description: "Rwanda has a rich mineral sector, with government policies supporting responsible mining and value addition. The country is a key producer of tantalum, tin, and tungsten.",
        keyPoints: [
          "Gold and tin mining",
          "Coltan and tantalum extraction",
          "Quarrying and cement production",
          "Gemstone exploration"
        ],
        image: "../assets/images/miniig.jpg"
      }
    ];
  
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-4xl text-gray-700 font-bold  text-center mt-30 mb-8">
          Investment Opport<span className="bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">unities in Rwanda</span>
        </h2>
        <div className="space-y-12">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-6"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full md:w-1/2 rounded-lg shadow-md"
              />
              <div className="md:w-1/2">
                <h3 className="text-2xl font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent mb-4">
                  {blog.title}
                </h3>
                <p className="text-gray-500 mb-4">{blog.description}</p>
                <ul className="list-disc pl-5 text-gray-500">
                  {blog.keyPoints.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default InvestmentOpportunities;
  