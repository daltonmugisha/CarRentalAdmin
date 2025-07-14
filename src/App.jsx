import { Routes, Route, useLocation } from "react-router-dom";
import FirstHome from "./components/firsthome";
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
import Navbar from "./components/navbar";
import LiveChatButton from "./components/LiveChatButton";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ClientChat from "./clientChat";
import BlogDetail from "./blogDetail";
import AdvertisementPopup from "./adv";
import SecondService from "./services/secondservice";
import ThirdService from "./services/thirdservice";
// import Header from "./components/header";



//contxt
// import { HotelProvider } from './context/HotelContext'; // Import provider
// import HotelCard from './book/HotelCard'; // Import component


function App() {
  const location = useLocation();
  const hideNavbarRoutes = ["/Adminpage", "/loginform"];
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);
  return (
        <div className="bg-white min-h-screen text-center text-white">
        {shouldShowNavbar && <Navbar />}{/* Conditionally render the Navbar */}
          <Routes>
            <Route path="/" element={
              <>
              <ToastContainer position="top-right" autoClose={3000}  />
                <LiveChatButton/>
                <AdvertisementPopup />
                <FirstHome />
                <Services />
                <WhyChooseBonet/>
                <PartnerLogos />
                <Testimonials />
                <NewExperience/>
                {/* <CTASection/> */}
                <Gallery/>
                <GreatSoftware />
                {/* <DesignDevelopmentApproach /> */}
                <FeaturedResources />
                <FAQ />
                <SuperFooter />
          
              </>
            } />
            <Route path="/blog/:title" element={
              <>
              <FirstService />
              <BlogDetail />
              {/* <LiveChatButton/> */}
              <SuperFooter />
              </>
            } />
            <Route path="/about-us" element={
              <>
                <SecondService />
                <MissionVisionComponent />
                <WhyChooseBonet/>
                {/* <ExperienceComponent /> */}
                <NewExperience/>
                <MeetOurFounder />
                <Testimonials />
                <Gallery/>
                <SuperFooter />
                {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/services" element={
              <>
                <FirstService />
                <ServicesPage />
                <WhyChooseBonet/>
                <Gallery/>
                <FAQ />
                <SuperFooter />
                {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/bookNow" element={
              <>
            <ThirdService />
            <ContainerWithButtons/>
            <Gallery/>
            <SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/booking" element={
              <>
            <FirstService />
            <ContainerWithButtons/>
            <Gallery/>
            <SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/contact" element={
              <>
            <FirstService /><ContactUs /><GoogleMapEmbed /><MapComponent/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/travel" element={
              <>
            <FirstService />
            <HotelHospitality/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/investment" element={
              <>
            <FirstService /><InvestmentBusinessSetup/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/consulting" element={
              <>
            <FirstService /><BusinessConsulting/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/hrsupport" element={
              <>
            <FirstService /><HRAdminSupport/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            <Route path="/customer" element={
              <>
            <FirstService /><Customer/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/business" element={
              <>
            <FirstService />
            <Busines/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/res-booking" element={
              <>
            <FirstService />
            <System/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/res-business" element={
              <>
            <FirstService /><Business/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
           
           <Route path="/res-leveraging" element={
              <>
            <FirstService /><LevelAging/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/res-recomm" element={
              <>
            <FirstService /><Recommendation/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/blog-investment" element={
              <>
            <FirstService /><InvestmentOpportunities/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/blog-travel-tips" element={
              <>
            <FirstService /><TravelTips/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />
            
            <Route path="/blog-business" element={
              <>
            <FirstService /><InvestingInRwanda/><BusinessRegistration/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/map" element={
              <>
            <FirstService /><MapComponent/><SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path="/visitrwanda" element={
              <>
            <FirstService />
            <VisitRwanda/>
            <WhyInvest/>
            <SuperFooter />
            {/* <LiveChatButton/> */}

              </>
            } />

            <Route path='/chat' element={
              <ClientChat />
            } />
          </Routes>
        </div>
  );
}

export default App;