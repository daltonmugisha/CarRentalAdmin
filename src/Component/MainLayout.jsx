import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";

export default function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="sticky top-0 h-full">
        <Sidebar />
      </div>

      {/* Main content */}
      <div
        className="flex-1 bg-[#1b2224] p-6 overflow-auto scrollbar-thin"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#4B5563 #1e1e1e",
        }}
      >
        <style>{`
          .scrollbar-thin::-webkit-scrollbar {
            width: 6px;
          }
          .scrollbar-thin::-webkit-scrollbar-track {
            background: #1e1e1e;
            border-radius: 9999px;
          }
          .scrollbar-thin::-webkit-scrollbar-thumb {
            background-color: #4B5563;
            border-radius: 9999px;
          }
          .scrollbar-thin::-webkit-scrollbar-thumb:hover {
            background-color: #9CA3AF;
          }
        `}</style>

        <Outlet /> {/* Renders child routes */}
      </div>
    </div>
  );
}
