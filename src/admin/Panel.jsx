// src/Panel.jsx
import React, { useState } from "react";
import HeaderTop from "./header";
import Sidebar from "./sidebar";
import HomeContent from "./right"; // default content
// import Booking from "./booking";
// import Messages from "./messages";
// import Blogs from "./blogs";
import FAQ from "./faq";
import Message from "./message";
import Booking from "./booking";
import Blogsec from "./blogs";
import Home from "./Home";
// import FAQs from "./faqs";

export default function Dashboard() {
  const [activeMenu, setActiveMenu] = useState("Home");

  const renderContent = () => {
    switch (activeMenu) {
      case "Home":
        return <Home />;
      case "Booking":
        return <Booking />;
      case "Messages":
        return <Message />;
      case "Blogs":
        return <Blogsec />;
      case "FAQs":
        return <FAQ />;
      default:
        return <HomeContent />;
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <HeaderTop />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        <main className="flex-1 overflow-y-auto bg-[#e2ebff]">{renderContent()}</main>
      </div>
    </div>
  );
}
