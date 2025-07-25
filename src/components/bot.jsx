import React, { useState, useEffect ,useRef } from "react";
import { FaQuestionCircle, FaTelegramPlane } from "react-icons/fa";
import { AiFillMessage } from "react-icons/ai";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { useTranslation } from "react-i18next";


// utils/secretKeyStorage.js

export function saveSecretKey(key) {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30); // Add 30 days

  const data = {
    key,
    expiresAt: expiresAt.toISOString(),
  };

  localStorage.setItem("secretKey", JSON.stringify(data));
}

export function getSecretKey() {
  const data = localStorage.getItem("secretKey");
  if (!data) return null;

  try {
    const { key, expiresAt } = JSON.parse(data);
    const now = new Date();

    if (new Date(expiresAt) > now) {
      return key; // still valid
    } else {
      localStorage.removeItem("secretKey"); // expired
      return null;
    }
  } catch {
    localStorage.removeItem("secretKey"); // cleanup
    return null;
  }
}


const ChatBot = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [clientId, setClientId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [liveChatSwitch, setLiveChatSwitch] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [showPulseText, setShowPulseText] = useState(true);
  const [firstMessageSent, setFirstMessageSent] = useState("");
  const [loading, setLoading] = useState(false);
  const [backendMessages, setBackendMessages] = useState([]);
    const [isTypingLive, setIsTypingLive] = useState(false);
  const [secret, setSecret] = useState(null);
  const messagesEndRef = useRef(null);

  // Generate client ID
  useEffect(() => {
    let id = localStorage.getItem("livechat_client_id");
    if (!id) {
      id = uuidv4();
      localStorage.setItem("livechat_client_id", id);
    }
    setClientId(id);
  }, []);

  // Toggle pulsing text
  useEffect(() => {
    const interval = setInterval(() => setShowPulseText((prev) => !prev), 2000);
    return () => clearInterval(interval);
  }, []);

  // Send message to backend
  const sendMessage = async () => {
    if (input.trim() === "") return;

    const userMsg = { from: "me", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await axios.post(
        "https://switchiify.net.rw/bonetProject/backend/public/ai-reply",
        {
          clientId,
          message: input,
        }
      );

      const aiReply = response.data.reply || "Thank you! We'll reply shortly.";

      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [...prev, { from: "ai", text: aiReply }]);
      }, 3500);
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { from: "ai", text: "Error contacting AI server." },
      ]);
    }
  };


 useEffect(() => {
    let existingKey = getSecretKey();
    if (!existingKey) {
      // Generate new key and save
      const newKey = Math.random().toString(36).substring(2, 15);
      saveSecretKey(newKey);
      existingKey = newKey;
    }

    setSecret(existingKey);
  }, []);


  const sendMessageBackend = () => {
// date  in this format 2025-07-24 15:27:35 
const theDate = new Date();
const formattedDate = theDate.toISOString().slice(0, 19).replace("T", " ");


    const dataForm = new FormData();
    dataForm.append("message", firstMessageSent);
    dataForm.append("session_id", secret);
    dataForm.append("sender_name","FHT")
    dataForm.append("sender_type", "customer");
    dataForm.append("file_name", "");
    dataForm.append("date", formattedDate);



    try {
    
      setFirstMessageSent("");

      axios.post("https://switchiify.net.rw/bonetProject/backend/public/chats", dataForm, {
        headers: {
          "Content-Type": "multipart/form-data",
      }})
        .then((response) => {
          const data = response.data;
          console.log("Response from backend:", data.message);
     
        })
        .catch((error) => {
          console.error(error);
        })
        .finally(() => {
          setIsTypingLive(false);
        });
    } catch (error) {
      console.error("Error sending message:", error);
      setIsTypingLive(false);
    }


  }

// get messages from backend per every one second
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(
          `https://switchiify.net.rw/bonetProject/backend/public/chats?session_id=${secret}`
        );
        setBackendMessages(response.data.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    const interval = setInterval(fetchMessages, 1000);
    return () => clearInterval(interval);
  }, [secret]);
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [backendMessages, isTypingLive,input,isTyping]);

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        onClick={() => {
          setShowChat(true)
          // save the random secret key to local storage or cooky with or to last for 30 days


       
   

        }}
        className="fixed bottom-[3.25rem] right-10 flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-5 py-3 rounded-full shadow-xl z-[9999]"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AiFillMessage className="w-6 h-6" />
        <AnimatePresence>
          {showPulseText && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="whitespace-nowrap overflow-hidden font-bold"
            >
              {t("liveChat.button") || "Chat with us"}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Intro Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999]">
          <div
            className="absolute inset-0 bg-black opacity-60"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="relative bg-white p-6 rounded-lg shadow-2xl w-96 flex flex-col">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-3 text-2xl font-bold text-gray-500 hover:text-red-500"
            >
              &times;
            </button>
            <h2 className="text-lg font-bold text-blue-600">Bonet Elite Service</h2>
            <p className="mt-2 text-gray-700">
              {t("chatbot.disclaimer") || "You're about to open a Live Chat with our AI assistant."}
            </p>
            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="agree"
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-5 h-5"
              />
              <label htmlFor="agree" className="ml-2 text-gray-700 text-sm">
                {t("chatbot.agreeTerms") || "I agree to the terms"}
              </label>
            </div>
            <button
              onClick={() => {
                if (agreed) {
                  setIsOpen(false);
                  setShowChat(true);
                }
              }}
              disabled={!agreed}
              className={`mt-4 w-full px-4 py-2 rounded text-white shadow-md ${
                agreed ? "bg-blue-600 hover:scale-105" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              {t("chatbot.continue") || "Continue"}
            </button>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {showChat && (
        <div className="fixed bottom-5 right-5 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-[9999]">
          {/* Header with ❓ icon */}
          <div className="p-4 bg-blue-600 text-white rounded-t-2xl shadow-md flex items-center justify-between">
            <div className="flex items-center gap-3">
            <div className="bg-white w-10 h-10 rounded-full">

              <img src="./assets/images/logo.png" alt="" />

            </div>
            <div className="text-sm">
                
              <div>
                <p className="text-lg font-bold">
                {t("chatbot.bonetChatbotTitle") || "Bonet Chat"}
              </p>
            

              </div >
<div className="flex items-center justify-between gap-2 mr-[-30px]">
  <p className="text-left">Online</p>
  <div>
    <button
      className={`px-3 py-1 text-sm rounded-full shadow-md mr-2 ${
        liveChatSwitch
          ? "bg-blue-600 text-white"
          : "bg-white text-blue-600"
      }`}
      onClick={() => setLiveChatSwitch(false)}
    >
      Live support
    </button>
    <button
      className={`px-3 py-1 text-sm rounded-full shadow-md ${
        !liveChatSwitch
          ? "bg-blue-600 text-white"
          : "bg-white text-blue-600"
      }`}
      onClick={() => setLiveChatSwitch(true)}
    >
      AI support
    </button>
  </div>
</div>

              
            </div>
            </div>

            {/* ❓ and ❌ Icons */}
            <div className="flex items-center gap-0">
             
              <button
                onClick={() => setShowChat(false)}
                className="text-2xl font-bold hover:text-red-300"
              >
                &times;
              </button>
            </div>
          </div>

        {liveChatSwitch ? <>
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-100 space-y-4 font-lato">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`w-fit max-w-[75%] px-4 py-2 text-sm rounded-2xl relative break-words font-lato ${
                  m.from === "me"
                    ? "ml-auto bg-blue-500 text-white rounded-br-none"
                    : "mr-auto bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                {m.from === "ai" ? (
                  <span dangerouslySetInnerHTML={{ __html: m.text }} />
                ) : (
                  m.text
                )}
                <div
                  className={`absolute top-0 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ${
                    m.from === "me"
                      ? ""
                      : "left-[-10px] border-r-[10px] border-r-white"
                  }`}
                />
                <div ref={messagesEndRef} />
              </div>
            ))}

            {isTyping && (
              <div className="w-fit max-w-[75%] px-4 py-2 text-sm rounded-2xl bg-white text-gray-800 border mr-auto">
                <span className="animate-pulse">Bonet Assistant is typing...</span>
              </div>
            )}
          </div>

          {/* Input Field */}
          <div className="p-3 bg-white border-t border-gray-300 flex items-center gap-2 rounded-b-1xl">
            <input
              type="text"
              className="flex-1 px-4 py-2 border border-gray-300 text-black rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder={t("chatbot.askPlaceholder") || "Type your message..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full"
            >
              <FaTelegramPlane className="w-4 h-4" />
            </button>
          </div>
        </>:<>
          {/*Backend Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-100 space-y-4 font-lato">
            {backendMessages.map((m, i) => (
              <div
                key={i}
                className={`w-fit max-w-[75%] px-4 py-2 text-sm rounded-2xl relative break-words font-lato ${
                  m.sender_type === "customer"
                    ? "ml-auto bg-blue-500 text-white rounded-br-none"
                    : "mr-auto bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                {m.sender_type === "admin" ? (
                  <span dangerouslySetInnerHTML={{ __html: m.message }} />
                ) : (
                  m.message
                )}
                <div
                  className={`absolute top-0 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ${
                    m.sender_type === "customer"
                      ? ""
                      : "left-[-10px] border-r-[10px] border-r-white"
                  }`}
                />
                  <div ref={messagesEndRef} />
              </div>
            ))}

            {isTypingLive && (
              <div className="w-fit max-w-[75%] px-4 py-2 text-sm rounded-2xl bg-white text-gray-800 border mr-auto">
                <span className="animate-pulse">Bonet Assistant is typing...</span>
              </div>
            )}
          </div>

          {/* Input Field */}
          <div className="p-3 bg-white border-t border-gray-300 flex items-center gap-2 rounded-b-1xl">
            <input
              type="text"
              className="flex-1 px-4 py-2 border border-gray-300 text-black rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder={t("chatbot.askPlaceholder") || "Type your message..."}
              value={firstMessageSent}
            
              onChange={(e)=> setFirstMessageSent(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessageBackend()}
            />
            <button
              onClick={sendMessageBackend}
              className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full"
            >
              <FaTelegramPlane className="w-4 h-4" />
            </button>
          </div>
        </>}
        </div>
      )}
    </>
  );
};

export default ChatBot;
