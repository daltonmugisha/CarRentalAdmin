import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Testimonials from "./components/reviews";
import Reviews from "./components/reviews";
import Services from "./components/services";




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
          <Testimonials/>
          </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
