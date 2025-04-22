import React, { useState } from "react";
import { FaQuestionCircle, FaTelegramPlane } from "react-icons/fa";
import KnowledgeBase from "./knowledge";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstMessageSent, setFirstMessageSent] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleOpenModal = () => setIsOpen(true);
  const handleCloseModal = () => setIsOpen(false);

  const handleContinue = () => {
    setIsOpen(false);
    setShowChat(true);
  };

  const getResponse = (userInput) => {
    userInput = userInput.toLowerCase().trim();
    return KnowledgeBase[userInput] || KnowledgeBase["default"];
  };

  const sendMessage = () => {
    if (input.trim()) {
      setFirstMessageSent(true);
      setMessages([...messages, `You: ${input}`]);
      setInput("");
      setLoading(true);
      setTimeout(() => {
        const botResponse = getResponse(input);
        setMessages((prevMessages) => [...prevMessages, botResponse]);
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <>
      {/* Question Mark Button */}
      <div className="fixed z-[99999]">
        <button
          onClick={handleOpenModal}
          className="bg-blue-400 text-white p-1 rounded-full shadow-lg hover:bg-blue-500 transition duration-300"
        >
          <FaQuestionCircle className="text-2xl" />
        </button>
      </div>

      {/* Intro Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div
            className="absolute inset-0 bg-black opacity-70"
            onClick={handleCloseModal}
          ></div>
          <div className="relative bg-white p-6 rounded-lg shadow-xl w-90 h-96 flex flex-col">
            <button
              onClick={handleCloseModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>
            <h2 className="text-lg font-bold bg-[#188bff] bg-clip-text text-transparent">
              Bonet Elite Service
            </h2>
            <p className="text-gray-700 mt-2">
              You are about to open an AI customer support chatbot designed
              specifically for Bonet Elite Service. This chatbot is here to
              guide you and provide assistance solely related to this service.
            </p>
            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="agree"
                className="w-5 h-5"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
              />
              <label htmlFor="agree" className="text-gray-700 ml-2">
                I agree to the terms
              </label>
            </div>
            <button
              onClick={handleContinue}
              disabled={!agreed}
              className={`mt-4 w-full px-4 py-2 rounded text-white shadow-md ${
                agreed
                  ? "bg-[#188bff] hover:scale-105"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Continue to Chat
            </button>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {showChat && (
        <div className="fixed bottom-5 right-5 w-80 h-96 bg-white shadow-lg rounded-lg border border-gray-200 flex flex-col z-[9999]">
          <div className="p-3 bg-[#188bff] text-white flex items-center justify-between rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="bg-white w-10 h-8 rounded-full">
                <img
                  src="../assets/images/logo.png"
                  alt="Logo"
                  className="w-9 h-8 rounded-full"
                />
              </div>
              <div>
                <p className="text-sm">Chat with customer support</p>
                <p className="font-bold">Bonet Elite Service Chatbot</p>
              </div>
            </div>
            <button
              onClick={() => setShowChat(false)}
              className="text-white text-2xl font-bold cursor-pointer"
            >
              &times;
            </button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto">
            {!firstMessageSent && (
              <div className="flex justify-center items-center h-full">
                <p className="text-gray-700 text-lg">
                  What can I help you with?
                </p>
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className="flex mb-2">
                {!msg.startsWith("You:") ? (
                  <div className="flex items-center gap-2 max-w-[80%] bg-gray-300 text-black rounded-lg p-2 mr-auto">
                    <img
                      src="../assets/images/logo.png"
                      alt="Bot"
                      className="w-8 h-8 rounded-full"
                    />
                    <span>{msg}</span>
                  </div>
                ) : (
                  <div className="text-sm p-2 rounded-lg max-w-[80%] bg-[#188bff] text-white ml-auto">
                    {msg.replace("You: ", "")}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-1 mt-2">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
              </div>
            )}
          </div>

          <div className="mt-2 p-3 flex items-center gap-3 ml-4 border border-[#edf9ff] shadow-md"
               style={{ width: "18pc", height: "50px", borderRadius: "20px" }}>
            <input
              type="text"
              placeholder={firstMessageSent ? "" : "Ask anything"}
              className="flex-1 px-3 py-2 rounded-full text-gray-700 focus:outline-none placeholder-gray-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-[#188bff] text-white p-2 rounded-full"
            >
              <FaTelegramPlane />
            </button>
          </div>
          <h1 className="text-gray-500 text-center text-xs mb-1 mt-1">
            Customer Support Chatbot
          </h1>
        </div>
      )}
    </>
  );
};

export default ChatBot;
