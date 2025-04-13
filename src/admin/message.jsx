import React, { useState } from "react";
import { FaEnvelope, FaPlus } from "react-icons/fa";
import AllNew from "./message/mesnew";
import CurrentMessageList from "./message/currentmessage";
// import AllMessagesList from "./messages/MessagesList";
// import NewMessage from "./messages/NewMessage";

export default function Message() {
  const [selectedCard, setSelectedCard] = useState("none");

  return (
    <div className="w-full bg-[#e2ebff] h-full p-6">
      <h2 className="text-xl font-bold text-blue-500 mb-6">Messages Section</h2>

      {/* Top Cards */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {/* Current Messages Card */}
        <div
          onClick={() => setSelectedCard("current")}
          className={`flex justify-between items-center p-5 rounded-lg shadow-md cursor-pointer w-full md:w-1/2 ${
            selectedCard === "current" ? "bg-blue-50" : "bg-white"
          }`}
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-700">All Messages</h3>
            <p className="text-sm text-gray-500">Total: 45</p>
          </div>
          <FaEnvelope className="text-4xl text-blue-400" />
        </div>

        {/* Add Message Card */}
        <div
          onClick={() => setSelectedCard("add")}
          className={`flex justify-between items-center p-6 rounded-lg shadow-md cursor-pointer w-full md:w-1/2 ${
            selectedCard === "add" ? "bg-blue-50" : "bg-white"
          }`}
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Add Message</h3>
            <p className="text-sm text-gray-500">Click to read a new message</p>
          </div>
          <FaPlus className="text-4xl text-blue-400" />
        </div>
      </div>

      {/* Render Info Section */}
      {selectedCard === "add" ? (
        <AllNew />
      ) : selectedCard === "current" ? (
        <CurrentMessageList />
      ) : (
        <div className="text-gray-500 text-center py-10">
          <FaEnvelope className="text-5xl mb-4 mx-auto text-gray-400" />
          <p>Message info will be displayed here.</p>
        </div>
      )}
    </div>
  );
}
