// src/components/New.jsx
import React from "react";
import BlogForm from "./BlogForm";

export default function New() {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-500 mb-4">Add New Blog</h3>
      <BlogForm />
    </div>
  );
}
