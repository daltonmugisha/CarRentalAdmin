import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiFillMessage } from "react-icons/ai";
import { FaTelegramPlane } from "react-icons/fa";
import axios from "axios";

const LiveChatButton = () => {
  const { t } = useTranslation();
  const [showText, setShowText] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [firstMessageSent, setFirstMessageSent] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [userInfo, setUserInfo] = useState({ full_name: "", email: "", phone_number: "" });
  const socketRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => setShowText((prev) => !prev), 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showChat && !socketRef.current) {
      socketRef.current = new WebSocket("ws://localhost:8888?role=client");

      socketRef.current.onmessage = (event) => {
        setMessages((prev) => [...prev, { text: event.data }]);
      };
    }

    return () => {
      socketRef.current?.close();
      socketRef.current = null;
    };
  }, [showChat]);

  const sendMessage = () => {
    if (input.trim() === "") return;

    const newMsg = { from: "me", text: input };
    socketRef.current?.send(input);
    setMessages((prev) => [...prev, newMsg]);

    if (!firstMessageSent) {
      setFirstMessageSent(true);
      setInput("");
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {  text: "Thanks for reaching out. Please fill the form below." },
        ]);
        setFormVisible(true);
      }, 600);
    } else {
      setInput("");
    }
  };

  const submitUserMessage = async () => {
    const { full_name, email, phone_number } = userInfo;

    if (!full_name || !email || !phone_number) {
      alert("Please fill out all fields.");
      return;
    }

    try {
      const firstUserMessage = messages.find((m) => m.from === "me")?.text || "";
      const { data } = await axios.post("http://localhost:8080/bonetProject/backend/public/chats", {
        full_name,
        email,
        phone_number,
        message: firstUserMessage,
      });

      
      setMessages((prev) => [...prev, { text: "Your message has been submitted!" }]);
      setFormVisible(false);
    } catch (error) {
      console.error(error);
      alert("There was an error submitting your message.");
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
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
                {t("liveChat.button")}
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Intro Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div className="absolute inset-0 bg-black opacity-70" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white p-6 rounded-lg shadow-xl w-90 h-96 flex flex-col">
            <button onClick={() => setIsOpen(false)} className="absolute top-2 right-2 text-xl">&times;</button>
            <h2 className="text-lg font-bold text-blue-600">Bonet Elite Service</h2>
            <p className="mt-2 text-gray-700">
              You are about to open a Live Chat with our Agents designed specifically for Bonet Elite Service.
            </p>
            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="agree"
                checked={agreed}
                onChange={() => setAgreed(!agreed)}
                className="w-5 h-5"
              />
              <label htmlFor="agree" className="ml-2 text-gray-700">I agree to the terms</label>
            </div>
            <button
              disabled={!agreed}
              onClick={() => { setIsOpen(false); setShowChat(true); }}
              className={`mt-4 px-4 py-2 rounded text-white ${agreed ? "bg-blue-600 hover:scale-105" : "bg-gray-400 cursor-not-allowed"}`}
            >
              {t("liveChat.continue")}
            </button>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {showChat && (
        <div className="fixed bottom-5 right-5 w-80 h-[500px] bg-white shadow-lg rounded-lg flex flex-col z-[9999]">
          <div className="p-3 bg-blue-600 text-white flex items-center justify-between rounded-t-lg">
            <div>
              <p className="text-sm">Chat with Our Agent</p>
              <p className="font-bold">Bonet Elite Service Live Chat</p>
            </div>
            <button onClick={() => setShowChat(false)} className="text-2xl font-bold">&times;</button>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {!firstMessageSent && (
              <p className="text-gray-700 text-center mt-20">What can we help you with?</p>
            )}
            {messages.map((m, i) => (
              <div
              key={i}
              className={`relative p-3 rounded-xl w-fit max-w-[80%] text-sm ${
                m.from === 'me'
                  ? 'ml-auto bg-blue-500 text-white before:content-[""] before:absolute before:right-[-15px] before:top-3 before:border-[10px] before:border-transparent before:border-l-blue-500'
                  : 'mr-auto bg-gray-200 text-black before:content-[""] before:absolute before:left-[-15px] before:top-3 before:border-[10px] before:border-transparent before:border-r-gray-200'
              }`}
            >
              {m.text}
            </div>
            
            
            ))}
          </div>

          {formVisible ? (
            <div className="p-1 border-t border-gray-200">
              <input
                type="text"
                placeholder="Your Full Name"
                value={userInfo.full_name}
                onChange={(e) => setUserInfo({ ...userInfo, full_name: e.target.value })}
                className="w-full px-2 py-1 rounded border text-black"
              />
              <input
                type="email"
                placeholder="Email"
                value={userInfo.email}
                onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                className="w-full px-2 py-1 rounded border text-black"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={userInfo.phone_number}
                onChange={(e) => setUserInfo({ ...userInfo, phone_number: e.target.value })}
                className="w-full px-2 py-1 rounded border text-black"
              />
              <button
                onClick={submitUserMessage}
                className="w-full bg-blue-600 text-white py-2 rounded"
              >
                Submit
              </button>
            </div>
          ) : (
            <div className="p-1 flex items-center gap-2 border-t border-gray-200">
              <input
                type="text"
                className="flex-1 px-3 py-2 rounded-full text-black border"
                placeholder="Type your message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                className="bg-blue-600 text-white p-2 rounded-full"
              >
                <FaTelegramPlane />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default LiveChatButton;
