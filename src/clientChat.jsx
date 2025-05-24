import React, { useEffect, useRef, useState } from "react";

export default function ClientChat({ clientEmail }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const socketRef = useRef();

  useEffect(() => {
    socketRef.current = new WebSocket(`ws://localhost:8888?role=client&email=${clientEmail}`);

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, { from: data.from, text: data.text }]);
    };

    return () => socketRef.current?.close();
  }, [clientEmail]);

  const sendMessage = () => {
    if (input.trim()) {
      socketRef.current.send(JSON.stringify({ text: input }));
      setMessages((prev) => [...prev, { from: "me", text: input }]);
      setInput("");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow-lg rounded-2xl border border-gray-200">
  <h2 className="text-xl font-semibold mb-4 text-center text-blue-600">Client Chat</h2>

  <div className="h-64 overflow-y-auto mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
    {messages.map((msg, i) => (
      <p key={i} className="text-sm">
        <strong className="text-blue-500">{msg.from}:</strong> {msg.text}
      </p>
    ))}
  </div>

  <div className="flex gap-2">
    <input
      className="flex-grow p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-black"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Type your message..."
    />
    <button
      onClick={sendMessage}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
    >
      Send
    </button>
  </div>
</div>

  );
}
