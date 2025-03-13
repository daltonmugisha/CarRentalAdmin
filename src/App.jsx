import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Testimonials from "./components/reviews";
import Reviews from "./components/reviews";
import Services from "./components/services";
import TrustedCompanies from "./components/company";
import PartnerLogos from "./components/partener";
import CustomerReviews from "./components/customer";
import CaseStudies from "./components/caseStudy";
import GreatSoftware from "./components/greatSoftware";
import DesignDevelopmentApproach from "./components/features";
import TechStack from "./components/techStack";
import HowDevelopmentWorks from "./components/howDev";
import FeaturedResources from "./components/resources";
import SuperFooter from "./components/Superfooter";
import FAQ from "./components/footer";



function App() {
  return (
    <Router>
      <div className="bg-white min-h-screen text-center text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
             <Home />
             <Services />
             <TrustedCompanies />
             <PartnerLogos />
             <Testimonials />
            <CaseStudies />
            <GreatSoftware />
            <DesignDevelopmentApproach />
            {/* <TechStack /> */}
            <HowDevelopmentWorks />
            <FeaturedResources />
            <FAQ/>
            <SuperFooter/>
            
          </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
