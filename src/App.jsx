import { Routes, Route, useLocation } from "react-router-dom";
import FirstHome from "./components/firsthome";
import Navbar from "./components/navbar";
import Testimonials from "./components/reviews";
import Services from "./components/services";
import TrustedCompanies from "./components/company";
import PartnerLogos from "./components/partener";
import CaseStudies from "./components/caseStudy";
import GreatSoftware from "./components/greatSoftware";
import DesignDevelopmentApproach from "./components/features";
import HowDevelopmentWorks from "./components/howDev";
import FeaturedResources from "./components/resources";
import SuperFooter from "./components/Superfooter";
import FAQ from "./components/footer";
import MissionVisionComponent from "./aboutUs/mission";
import ExperienceComponent from "./aboutUs/experience";
import AboutUs from "./aboutUs/about";
import ServicesPage from "./services/service";
import FirstService from "./services/firstservice";
import FirstContact from "./contact/firstcontact";
import ContactUs from "./contact/contact";
import ChatBot from "./components/bot";
import MeetOurFounder from "./aboutUs/founder";
import GoogleMapEmbed from "./contact/map";
import FirstBot from "./chatbot/firstbot";
import Customer from "./chatbot/customer";
import Busines from "./chatbot/business";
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
import HotelHospitality from "./services/hotel";
import ExecutiveApartments from "./services/apartments";
import InvestmentBusinessSetup from "./services/setup";
import BusinessConsulting from "./services/consult";
import HRAdminSupport from "./services/hr";
import WhyChooseBonet from "./services/whychoose";
import Gallery from "./components/visitrwanda";
import ContainerWithButtons from "./book/container"
import NewExperience from "./aboutUs/newexperience";
import VisitRwanda from "./visit/visit";
import WhyInvest from "./visit/why";
import BusinessRegistration from "./blogs/busreg";
import LoginForm from "./admin/loginfom";
import Header from "./admin/header";
import Sidebar from "./admin/sidebar";
import Home from "./admin/right";
import Panel from "./admin/Panel";



//contxt
// import { HotelProvider } from './context/HotelContext'; // Import provider
// import HotelCard from './book/HotelCard'; // Import component


function App() {
  // const location = useLocation();
  const location = useLocation();
  const hideNavbarRoutes = ["/Adminpage", "/loginform"];
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);
  return (
    
      
        <div className="bg-white min-h-screen text-center text-white">
        {shouldShowNavbar && <Navbar />} {/* Conditionally render the Navbar */}
          <Routes>
            <Route path="/" element={
              <>
                {/* <ChatBot /> */}
                <FirstHome /><Services />
                <PartnerLogos /><Testimonials />
                <NewExperience/>
                {/* <CTASection/> */}
                <Gallery/>
                <GreatSoftware />
                {/* <DesignDevelopmentApproach /> */}
                <FeaturedResources />
                <FAQ /><SuperFooter />
          
              </>
            } />
            <Route path="/about-us" element={
              <>
                <FirstService /><MissionVisionComponent /><WhyChooseBonet/>
                {/* <ExperienceComponent /> */}
                <NewExperience/>
                <MeetOurFounder />
                <Testimonials />
                <Gallery/>
                <SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/services" element={
              <>
                <FirstService /><ServicesPage /><WhyChooseBonet/><FAQ />
                <Gallery/>
                <SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/bookNow" element={
              <>
            <FirstService />
            <ContainerWithButtons/>
            <Gallery/>
            <SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/booking" element={
              <>
            <FirstService />
            <ContainerWithButtons/>
            <Gallery/>
            <SuperFooter /><ChatBot />
              </>
            } />
            <Route path="/contact" element={
              <>
            <FirstService /><ContactUs /><GoogleMapEmbed /><MapComponent/><SuperFooter /><ChatBot />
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
            <Route path="/customer" element={
              <>
            <FirstService /><Customer/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/business" element={
              <>
            <FirstService /><Busines/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-booking" element={
              <>
            <FirstService /><System/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-business" element={
              <>
            <FirstService /><Business/><SuperFooter /><ChatBot />
              </>
            } />
           
           <Route path="/res-leveraging" element={
              <>
            <FirstService /><LevelAging/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/res-recomm" element={
              <>
            <FirstService /><Recommendation/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/blog-investment" element={
              <>
            <FirstService /><InvestmentOpportunities/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/blog-travel-tips" element={
              <>
            <FirstService /><TravelTips/><SuperFooter /><ChatBot />
              </>
            } />
            
            <Route path="/blog-business" element={
              <>
            <FirstService /><InvestingInRwanda/><BusinessRegistration/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/map" element={
              <>
            <FirstService /><MapComponent/><SuperFooter /><ChatBot />
              </>
            } />

            <Route path="/visitrwanda" element={
              <>
            <FirstService />
            <VisitRwanda/>
            <WhyInvest/>
            <SuperFooter />
            <ChatBot />
              </>
            } />

            <Route path="/loginform" element={
              <>
            <LoginForm/>
            <ChatBot />
              </>
            } />
            <Route path="/Adminpage" element={
              <>
              <Panel/>
              </>
            }/>


          </Routes>
        </div>
  );
}

export default App;