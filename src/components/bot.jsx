import React, { useState, useEffect } from "react";
import { FaTelegramPlane, FaEllipsisV, FaChevronDown, FaPaperclip } from "react-icons/fa";
import KnowledgeBase from "./knowledge";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    "Welcome to Bonet Concierge Services. How can we help you?"
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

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
      const userMessage = input;
      setMessages([...messages, `You: ${userMessage}`]);
      setInput("");
      setLoading(true);

      setTimeout(() => {
        const botResponse = getResponse(userMessage);
        setMessages((prevMessages) => [...prevMessages, botResponse]);
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <>
      {!showChat && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 py-3 rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680] text-white shadow-lg hover:scale-105 transition-transform fixed bottom-16 right-16 z-[9999]"
        >
          <img src="../assets/images/bott.png" alt="Chatbot" className="w-10 h-7" />
          <span style={{ fontWeight: "700", marginRight: "10px" }}>Need help?</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div className="absolute inset-0 bg-black opacity-70" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white p-6 rounded-lg shadow-xl border-2 border-transparent bg-clip-border w-90 h-96 flex flex-col">
            <button onClick={() => setIsOpen(false)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl cursor-pointer">&times;</button>
            <h2 className="text-lg font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Bonet Concierge Service</h2>
            <p className="text-gray-700 mt-2">You are about to open an AI chatbot designed specifically for Bonet Concierge Service.
              This chatbot is here to guide you and provide assistance solely related to this service.
              It does not respond to inquiries unrelated to Bonet Concierge Service.</p>
            <div className="flex items-center mt-4">
              <input type="checkbox" id="agree" className="w-5 h-5" checked={agreed} onChange={() => setAgreed(!agreed)} />
              <label htmlFor="agree" className="text-gray-700 ml-2">I agree to the terms</label>
            </div>
            <button onClick={handleContinue} disabled={!agreed} className={`mt-4 w-full px-4 py-2 rounded text-white shadow-md ${agreed ? "bg-gradient-to-r from-[#57007B] to-[#F76680] hover:scale-105" : "bg-gray-400 cursor-not-allowed"}`}>Continue to Chat</button>
            <button onClick={() => setIsOpen(false)} className="mt-2 text-sm text-gray-500 hover:text-gray-700">Cancel</button>
          </div>
        </div>
      )}

      {showChat && (
        <div className="fixed bottom-5 right-5 w-80 h-96 bg-white shadow-lg rounded-lg border border-gray-200 flex flex-col z-[9999]">
          <div className="p-3 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white flex items-center justify-between rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="bg-white w-10 h-8 rounded-full">
                <img src="../assets/images/logo.png" alt="Logo" className="w-9 h-8 rounded-full" />
              </div>
              <div>
                <p className="text-sm">Chat with</p>
                <p className="font-bold">Bonet Concierge Service Chatbot</p>
              </div>
            </div>
            <button onClick={() => setShowChat(false)} className="text-white text-2xl font-bold cursor-pointer">&times;</button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto bg-cover bg-center" style={{ backgroundImage: "url('../assets/images/chatt.PNG')" }}>
  {messages.map((msg, index) => (
    <div key={index} className="flex mb-2">
      {/* Bot Response */}
      {!msg.startsWith("You:") ? (
        <div className="flex items-center gap-2 max-w-[80%] w-auto bg-gray-300 text-black rounded-lg p-2 mr-auto text-left 
                        break-words whitespace-pre-wrap overflow-hidden">
          <img src="../assets/images/logo.png" alt="Bot" className="w-8 h-8 rounded-full" />
          <span>{msg}</span>
        </div>
      ) : (
        /* User Message */
        <div className="text-sm p-2 rounded-lg max-w-[80%] w-auto inline-block bg-gradient-to-r from-[#57007B] to-[#F76680] text-white self-end ml-auto text-left 
                        break-words whitespace-pre-wrap overflow-hidden">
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







          <div className="border-t border-gray-200 mt-2 p-3 flex items-center gap-3">
            {/* <FaPaperclip className="text-gray-500 cursor-pointer" /> */}
            <input 
              type="text" 
              placeholder="Enter your message..." 
              className="flex-1 px-3 py-2 border rounded-full text-gray-700 focus:outline-none" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage} className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white p-2 rounded-full">
              <FaTelegramPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;