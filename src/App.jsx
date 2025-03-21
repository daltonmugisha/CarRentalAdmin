import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HotelProvider } from "./context/HotelContext";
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
import MeetOurFounder from "./aboutUs/founder";
import HRSupport from "./services/hr-support";
import TravelHospitality from "./services/travel";
import BusinessSetup from "./services/investment";
import Consulting from "./services/consulting";
import GoogleMapEmbed from "./contact/map";
import BookingSelection from "./bookNow/bookingdisplay";
import FirstBot from "./chatbot/firstbot";
import Customer from "./chatbot/customer";
import Booking from "./chatbot/booking";
import Busines from "./chatbot/business";
import Voice from "./components/voice";
import FirstResource from "./resources/firstresource";
import LevelAging from "./resources/Leveraging";
import Recommendation from "./resources/Recommendations";
import Business from "./resources/Business";
import System from "./resources/Booking";
import FirstDocument from "./documet/firstdocument";
import DocumentSetupCard from "./documet/document";
import BusinessInsights from "./documet/secdocument";


function App() {
  return (
    <HotelProvider>
      <Router>
        <div className="bg-white min-h-screen text-center text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={
              <>
                <ChatBot />
                {/* <Voice/> */}
                <Home /><Services /><TrustedCompanies /><PartnerLogos /><Testimonials /><CaseStudies />
                <GreatSoftware /><DesignDevelopmentApproach /><HowDevelopmentWorks /><FeaturedResources />
                <FAQ /><SuperFooter />
              </>
            } />
            <Route path="/about-us" element={
              <>
                <AboutUs /><ExperienceComponent /><MissionVisionComponent /><MeetOurFounder />
                <Testimonials /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/services" element={
              <>
                <FirstService /><ServicesPage /><FAQ /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/bookNow" element={
              <>
            <FirstBook /><BookNow /><SuperFooter /><ChatBot />
              </>
            } />
            {/* <Route path="/pricing" element={
              <>
            <FirstPrice /><Pricing /><SuperFooter /><ChatBot />
              </>
            } /> */}
            <Route path="/document" element={
              <>
            <FirstDocument/><DocumentSetupCard/><BusinessInsights/><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/contact" element={
              <>
            <FirstContact /><ContactUs /><GoogleMapEmbed /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/travel" element={
              <>
            <FirstService /><TravelHospitality /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/investment" element={
              <>
            <FirstService /><BusinessSetup /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/consulting" element={
              <>
            <FirstService /><Consulting /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/hr-support" element={
              <>
            <FirstService /><HRSupport /><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/booking-selection" element={
              <>
            <FirstBook /><BookingSelection /><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/customer" element={
              <>
            <FirstBot /><Customer/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/bookings" element={
              <>
            <FirstBot /><Booking/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/business" element={
              <>
            <FirstBot /><Busines/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-booking" element={
              <>
            <FirstResource/><System/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-business" element={
              <>
            <FirstResource/><Business/><SuperFooter /><ChatBot />
              </>
            } />
           
           <Route path="/res-leveraging" element={
              <>
            <FirstResource/><LevelAging/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-recomm" element={
              <>
            <FirstResource/><Recommendation/><SuperFooter /><ChatBot />
              </>
            } />

          </Routes>
        </div>
      </Router>
    </HotelProvider>
  );
}

export default App;