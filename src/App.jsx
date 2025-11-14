// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Component/Login";
import MainLayout from "./Component/MainLayout";
import Dashboard from "./Component/Menus/Dashboard/Dashboard";

const App = () => {
  const isLoggedIn = true; 

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />}
        />

        {/* Layout Route */}
        <Route
          path="/"
          element={isLoggedIn ? <MainLayout /> : <Navigate to="/" />}
        >
          {/* Nested routes */}
          <Route path="dashboard" element={<Dashboard />} />
          {/* You can add other menu routes here */}
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
