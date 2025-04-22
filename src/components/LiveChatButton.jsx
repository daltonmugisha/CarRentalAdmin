import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiFillMessage } from "react-icons/ai";
import { FaTelegramPlane } from "react-icons/fa";

const LiveChatButton = () => {
  const [showText, setShowText] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [firstMessageSent, setFirstMessageSent] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowText(prev => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleOpenModal = () => setIsOpen(true);
  const handleCloseModal = () => setIsOpen(false);

  const handleContinue = () => {
    setIsOpen(false);
    setShowChat(true);
  };

  const sendMessage = () => {
    if (input.trim() === "") return;

    setMessages(prev => [...prev, `You: ${input}`]);
    setInput("");
    setFirstMessageSent(true);
    setLoading(true);

    setTimeout(() => {
      setMessages(prev => [...prev, "Hello! I'm here to help you."]);
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      {/* Live Chat Floating Button */}
      <motion.button
        onClick={handleOpenModal}
        className="fixed bottom-[3.25rem] right-10 flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-5 py-3 rounded-full shadow-xl overflow-hidden z-[9999]"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AiFillMessage className="w-6 h-6" />
        <AnimatePresence>
          {showText && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="whitespace-nowrap overflow-hidden font-bold"
            >
              <motion.span
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -10, opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                Live Chat
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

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
              You are about to open an Live Chat With our Agents designed
              specifically for Bonet Elite Service. This chat is here to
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
              Continue to Live Chat
            </button>
          </div>
        </div>
      )}

      {/* Live Chat Window */}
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
                <p className="text-sm">Chat with Our Agent</p>
                <p className="font-bold">Bonet Elite Service Live Chat</p>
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
                  What can we help you with?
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

          <div
            className="mt-2 p-3 flex items-center gap-3 ml-4 border border-[#edf9ff] shadow-md"
            style={{ width: "18pc", height: "50px", borderRadius: "20px" }}
          >
            <input
              type="text"
              placeholder={firstMessageSent ? "" : "Type your message"}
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
            Bonnet Elite Service LiveChat 
          </h1>
        </div>
      )}
    </>
  );
};

export default LiveChatButton;
