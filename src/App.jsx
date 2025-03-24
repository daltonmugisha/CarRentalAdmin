import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HotelProvider } from "./context/HotelContext";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Testimonials from "./components/reviews";
// import Reviews from "./components/reviews";
import Services from "./components/services";
import TrustedCompanies from "./components/company";
import PartnerLogos from "./components/partener";
// import CustomerReviews from "./components/customer";
import CaseStudies from "./components/caseStudy";
import GreatSoftware from "./components/greatSoftware";
import DesignDevelopmentApproach from "./components/features";
// import TechStack from "./components/techStack";
import HowDevelopmentWorks from "./components/howDev";
import FeaturedResources from "./components/resources";
import SuperFooter from "./components/Superfooter";
import FAQ from "./components/footer";
import MissionVisionComponent from "./aboutUs/mission";
import ExperienceComponent from "./aboutUs/experience";
import AboutUs from "./aboutUs/about";
import ServicesPage from "./services/service";
// import Pricing from "./pricing/price";
import BookNow from "./bookNow/book";
// import FirstPrice from "./pricing/firstprice";
import FirstService from "./services/firstservice";
import FirstBook from "./bookNow/firstbook";
import FirstContact from "./contact/firstcontact";
import ContactUs from "./contact/contact";
import ChatBot from "./components/bot";
import MeetOurFounder from "./aboutUs/founder";
// import HRSupport from "./services/hr-support";
// import TravelHospitality from "./services/travel";
// import BusinessSetup from "./services/investment";
// import Consulting from "./services/consulting";
import GoogleMapEmbed from "./contact/map";
import BookingSelection from "./bookNow/bookingdisplay";
import FirstBot from "./chatbot/firstbot";
import Customer from "./chatbot/customer";
import Booking from "./chatbot/booking";
import Busines from "./chatbot/business";
// import Voice from "./components/voice";
import FirstResource from "./resources/firstresource";
import LevelAging from "./resources/Leveraging";
import Recommendation from "./resources/Recommendations";
import Business from "./resources/Business";
import System from "./resources/Booking";
import FirstDocument from "./documet/firstdocument";
import DocumentSetupCard from "./documet/document";
import BusinessInsights from "./documet/secdocument";
import CTASection from "./components/call";
import MapComponent from "./navigation/map";
import InvestmentOpportunities from "./blogs/investment";
import TravelTips from "./blogs/trip";
import InvestingInRwanda from "./blogs/business";
import FirstInvestment from "./blogs/firstinvestment";
import FirstTravelTips from "./blogs/firsttrip";
import FirstBusinessStartup from "./blogs/firstbussiness";
import HotelNavigation from "./navigation/firstmap";
// import BusinessLicensingSteps from "./services/busreg";
// import BLsteps from "./services/licensing";
// import AdvisoryServices from "./services/advisory";
import HotelHospitality from "./services/hotel";
import ExecutiveApartments from "./services/apartments";
import InvestmentBusinessSetup from "./services/setup";
import BusinessConsulting from "./services/consult";
import HRAdminSupport from "./services/hr";
import WhyChooseBonet from "./services/whychoose";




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
                <Home /><Services />
                {/* <TrustedCompanies /> */}
                <PartnerLogos /><Testimonials /><CTASection/><CaseStudies />
                <GreatSoftware /><DesignDevelopmentApproach />
                {/* <HowDevelopmentWorks /> */}
                <FeaturedResources />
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
                <FirstService /><ServicesPage /><WhyChooseBonet/><FAQ /><SuperFooter /><ChatBot />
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
            <FirstService />
            <HotelHospitality/><ExecutiveApartments/><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/investment" element={
              <>
            <FirstService /><InvestmentBusinessSetup/><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/consulting" element={
              <>
            <FirstService /><BusinessConsulting/><SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/hr-support" element={
              <>
            <FirstService /><HRAdminSupport/><SuperFooter /><ChatBot />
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

            <Route path="/blog-investment" element={
              <>
            <FirstInvestment/><InvestmentOpportunities/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/blog-travel-tips" element={
              <>
            <FirstTravelTips/><TravelTips/><SuperFooter /><ChatBot />
              </>
            } />
            
            <Route path="/blog-business" element={
              <>
            <FirstBusinessStartup/><InvestingInRwanda/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/map" element={
              <>
            <HotelNavigation/><MapComponent/><SuperFooter /><ChatBot />
              </>
            } />

          </Routes>
        </div>
      </Router>
    </HotelProvider>
  );
}

export default App;