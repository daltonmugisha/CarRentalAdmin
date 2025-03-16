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
import MissionVisionComponent from "./aboutUs/mission";
import ExperienceComponent from "./aboutUs/experience";
import AboutUs from "./aboutUs/about";
import ServicesPage from "./services/service";
import Pricing from "./pricing/price";
import BookNow from "./bookNow/book";
import FirstPrice from "./pricing/firstprice";
import FirstService from "./services/firstservice";
import FirstBook from "./bookNow/firstbook";
import FirstContact from "./contact/firstcontact";
import ContactUs from "./contact/contact";
import ChatBot from "./components/bot";





function App() {
  return (
    <Router>
  <div className="bg-white min-h-screen text-center text-white">
    <Navbar />

    <Routes>
      <Route path="/" element={
        <>
        <ChatBot/>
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
          <FAQ />
          <SuperFooter />
        </>
      } />

      <Route path="/about-us" element={
        <>
          <AboutUs />
          <ExperienceComponent />
          <MissionVisionComponent />
          <Testimonials />
          <SuperFooter />
        <ChatBot/>

        </>
      } />

      <Route path="/services" element={
        <>
          <FirstService/>
          <ServicesPage />
          <FAQ />
          <SuperFooter />
        <ChatBot/>

        </>
      } />

      <Route path="/bookNow" element={
        <>
          <FirstBook/>
          <BookNow />
          <SuperFooter />
        <ChatBot/>

        </>
      } />

      <Route path="/pricing" element={
        <>
          <FirstPrice/>
          <Pricing />
          <SuperFooter />
        <ChatBot/>

        </>
      } />

<Route path="/contact" element={
        <>
          <FirstContact/>
          <ContactUs/>
          <SuperFooter />
        <ChatBot/>

        </>
      } />
    </Routes>
  </div>
</Router>

  );
}

export default App;
