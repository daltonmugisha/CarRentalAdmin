// src/components/New.jsx
import React from "react";
import AllNewMessagesList from "./newmessage";

export default function AllNew() {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-500 mb-4">Read New Messages</h3>
      <AllNewMessagesList />
    </div>
  );
}
