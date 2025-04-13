// src/components/CurrentBlogsList.jsx
import React from "react";
import BlogTable from "./blogtable";

export default function CurrentBlogsList() {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-500 ">Current Blogs</h3>
      <BlogTable />
    </div>
  );
}
