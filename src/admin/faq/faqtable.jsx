// src/components/FaqTable.jsx
import React, { useState } from "react";
import { FaEllipsisV } from "react-icons/fa";

export default function FaqTable() {
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const toggleDropdown = (index) => {
    setDropdownOpen(dropdownOpen === index ? null : index);
  };

  const faqData = [
    {
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces.",
    },
    {
      question: "How does useState work?",
      answer: "useState is a hook that lets you add state to functional components.",
    },
    {
      question: "What is JSX?",
      answer: "JSX is a syntax extension for JavaScript used with React.",
    },
    {
      question: "What are props in React?",
      answer: "Props are inputs passed into components to configure them.",
    },
    {
      question: "What is a component?",
      answer: "A component is a reusable piece of UI in a React application.",
    },
    {
        question: "What are props in React?",
        answer: "Props are inputs passed into components to configure them.",
      },
      {
        question: "What is a component?",
        answer: "A component is a reusable piece of UI in a React application.",
      },
  ];

  return (
    <div className="w-full h-full bg-[#e2ebff] mt-4">
      <div className="overflow-x-auto max-h-70 bg-white rounded-lg shadow-md">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Question</th>
              <th className="p-3">Answer</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {faqData.map((faq, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 font-medium">{faq.question}</td>
                <td className="p-3">{faq.answer}</td>
                <td className="p-3 relative">
                  <button onClick={() => toggleDropdown(index)}>
                    <FaEllipsisV />
                  </button>
                  {dropdownOpen === index && (
                    <div className="absolute right-0 mt-2 w-28 bg-white border rounded shadow z-10">
                      <button className="block w-full text-left px-4 py-2 text-green-600 hover:bg-gray-100">
                        Edit
                      </button>
                      <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
