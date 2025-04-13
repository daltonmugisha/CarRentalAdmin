import React from "react";
import AllMessagesList from "./allmessages";
// import FaqTable from "./faqtable";

export default function CurrentMessageList() {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-500 ">All Messages</h3>
      <AllMessagesList />
    </div>
  );
}
