import React, { useState } from "react";
import { FaTelegramPlane } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import KnowledgeBase from "./knowledge";
// import ConciergePopup from "./voice";
import { AiFillMessage } from "react-icons/ai";
import { FaMicrophone } from "react-icons/fa";
import ConciergePopup from "./voice";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [voiceOpen, setvoiceOpen] = useState(false);
  const [showVoice, setshowVoice] = useState(false);
  const [voiceChat, setvoiceChat] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstMessageSent, setFirstMessageSent] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleOpen = () => setShowOptions(!showOptions);
  const handleContinue = () => {
    setIsOpen(false);
    setShowChat(true);
  };

  const handlevoiceContinue = () => {
    setvoiceOpen(false);
    setshowVoice(true);
  };
  
  // const handleCloseVoiceChat = () => {
  //   setvoiceChat(false);
  //   setvoiceOpen(false); // Reset both states when closing
  // };
  
  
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
      <div className="fixed bottom-16 right-16 flex flex-col items-end space-y-2 z-[9999]">
        <AnimatePresence>
          {showOptions && (
            <>
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 20 }}
                exit={{ opacity: 0, x: 60 }}
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white shadow-lg p-4 rounded-full flex items-center justify-center absolute bottom-14 right-4"
              >
                <AiFillMessage className="text-xl" />      
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 20 }}
                exit={{ opacity: 0, x: -20 }}
                onClick={() => setvoiceOpen(true)}
                className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white shadow-lg p-4 rounded-full flex items-center justify-center absolute bottom-14 -left-4"
              >
                <FaMicrophone className="text-xl"/>
              </motion.button>
            </>
          )}
        </AnimatePresence>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div className="absolute inset-0 bg-black opacity-70" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white p-6 rounded-lg shadow-xl border-2 border-transparent w-90 h-96 flex flex-col">
            <button onClick={() => setIsOpen(false)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl">&times;</button>
            <h2 className="text-lg font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Bonet Concierge Service</h2>
            <p className="text-gray-700 mt-2">You are about to open an AI customer support chatbot designed specifically for Bonet Concierge Service.
              This chatbot is here to guide you and provide assistance solely related to this service.
              It does not respond to inquiries unrelated to Bonet Concierge Service.</p>
            <div className="flex items-center mt-4">
              <input type="checkbox" id="agree" className="w-5 h-5" checked={agreed} onChange={() => setAgreed(!agreed)} />
              <label htmlFor="agree" className="text-gray-700 ml-2">I agree to the terms</label>
            </div>
            <button onClick={handleContinue} disabled={!agreed} className={`mt-4 w-full px-4 py-2 rounded text-white shadow-md ${agreed ? "bg-gradient-to-r from-[#57007B] to-[#F76680] hover:scale-105" : "bg-gray-400 cursor-not-allowed"}`}>Continue to Chat</button>
          </div>
        </div>
      )}
      {voiceOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div className="absolute inset-0 bg-black opacity-70" onClick={() => setvoiceOpen(false)}></div>
          <div className="relative bg-white p-6 rounded-lg shadow-xl border-2 border-transparent w-90 h-96 flex flex-col">
            <button onClick={() => setvoiceOpen(false)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl">&times;</button>
            <h2 className="text-lg font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">Bonet Concierge Service</h2>
            <p className="text-gray-700 mt-2">Our voice assistant allows you to chat with an agent seamlessly. You can get
              instant support, navigate services hands-free, and receive quick responses to
              your inquiries. Enjoy a smooth and efficient concierge experience at your fingertips.</p>
            <div className="flex items-center mt-4">
              <input type="checkbox" id="agree" className="w-5 h-5" checked={agreed} onChange={() => setAgreed(!agreed)} />
              <label htmlFor="agree" className="text-gray-700 ml-2">I agree to the terms</label>
            </div>
            <button onClick={handlevoiceContinue} disabled={!agreed} className={`mt-4 w-full px-4 py-2 rounded text-white shadow-md ${agreed ? "bg-gradient-to-r from-[#57007B] to-[#F76680] hover:scale-105" : "bg-gray-400 cursor-not-allowed"}`}>Continue to Chat</button>
          </div>
        </div>
      )}

{/* {voiceChat && (
  <div key={voiceChat ? "open" : "closed"}>
    <ConciergePopup />
  </div>
)} */}


        {!showChat && (
          <button
            onClick={handleOpen}
            className="flex items-center gap-2 px-3 py-3 rounded-full bg-gradient-to-r from-[#57007B] to-[#F76680] text-white shadow-lg hover:scale-105 transition-transform"
          >
            <img src="../assets/images/bott.png" alt="Chatbot" className="w-10 h-7" />
            <span style={{ fontWeight: "700", marginRight: "10px" }}>Need help?</span>
          </button>
        )}
      </div>

      {showChat && (
        <div className="fixed bottom-5 right-5 w-80 h-96 bg-[#ebdadc] shadow-lg rounded-lg border border-gray-200 flex flex-col z-[9999]">
          <div className="p-3 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white flex items-center justify-between rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="bg-white w-10 h-8 rounded-full">
                <img src="../assets/images/logo.png" alt="Logo" className="w-9 h-8 rounded-full" />
              </div>
              <div>
                <p className="text-sm">Chat with customer support</p>
                <p className="font-bold">Bonet Concierge Service Chatbot</p>
              </div>
            </div>
            <button onClick={() => setShowChat(false)} className="text-white text-2xl font-bold cursor-pointer">&times;</button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto">
            {!firstMessageSent && (
              <div className="flex justify-center items-center h-full">
                <p className="text-gray-700 text-lg">What can I help you with?</p>
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className="flex mb-2">
                {!msg.startsWith("You:") ? (
                  <div className="flex items-center gap-2 max-w-[80%] w-auto bg-gray-300 text-black rounded-lg p-2 mr-auto">
                    <img src="../assets/images/logo.png" alt="Bot" className="w-8 h-8 rounded-full" />
                    <span>{msg}</span>
                  </div>
                ) : (
                  <div className="text-sm p-2 rounded-lg max-w-[80%] w-auto inline-block bg-gradient-to-r from-[#57007B] to-[#F76680] text-white self-end ml-auto">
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

          <div className="mt-2 p-3 flex items-center gap-3 bg-[#f3eaeb] ml-4 border border-gray-400 shadow-md" style={{ width: '18pc', height: '50px', borderRadius: '20px' }}>
            <input
              type="text"
              placeholder={firstMessageSent ? "" : "Ask anything"}
              className="flex-1 px-3 py-2 rounded-full text-gray-700 focus:outline-none placeholder-gray-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage} className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white p-2 rounded-full">
              <FaTelegramPlane />
            </button>
          </div>
          <h1 className="text-gray-500 text-center text-xs mb-1 mt-1">Customer Support Chatbot</h1>
        </div>
      )}

  {showVoice && (
          <div className="fixed bottom-5 right-5 w-80 h-96 bg-[#ebdadc] shadow-lg rounded-lg border border-gray-200 flex flex-col z-[9999]">
          <div className="p-3 bg-gradient-to-r from-[#57007B] to-[#F76680] text-white flex items-center justify-between rounded-t-lg">
         <div className="flex items-center gap-2">
           <div className="bg-white w-10 h-8 rounded-full">
             <img src="../assets/images/logo.png" alt="Logo" className="w-9 h-8 rounded-full" />
           </div>
           <div>
             <p className="text-sm">Chat with customer support</p>
             <p className="font-bold">Bonet Concierge Service Chatbot</p>
           </div>
         </div>
         <button onClick={() => setshowVoice(false)} className="text-white text-2xl font-bold">&times;</button>
       </div>

       <div className="flex-1 p-3 overflow-y-auto">
         {messages.length === 1 && !firstMessageSent ? (
           <div className="flex justify-center items-center h-full text-gray-500">
             {messages[0]}
           </div>
         ) : (
           messages.map((msg, index) => (
             <div key={index} className={`flex mb-2 ${msg.startsWith("You:") ? "justify-end" : "justify-start"}`}>
               <div className={`text-sm p-2 rounded-lg max-w-[80%] w-auto ${msg.startsWith("You:") ? "bg-gradient-to-r from-[#57007B] to-[#F76680] text-white" : "bg-gray-300 text-black"}`}>
                 {msg.replace("You: ", "")}
               </div>
             </div>
           ))
         )}
         {loading && (
           <div className="flex gap-1 mt-2">
             <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
             <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
             <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-300"></span>
           </div>
         )}
       </div>

       <div className="p-3 flex items-center justify-center bg-[#f3eaeb] border border-gray-400 shadow-md rounded-lg ml-4" style={{ width: '18pc', height: '50px', borderRadius: '20px' }}>
         <button className="bg-gradient-to-r from-[#57007B] to-[#F76680] text-white p-3 rounded-full">
           <FaMicrophone size={20} />
         </button>
       </div>
       <h1 className="text-gray-500 text-center text-xs mb-1 mt-1">Voice-Enabled Customer Support Chatbot</h1>
     </div>
   
 )}
    </>
  );
};

export default ChatBot;
