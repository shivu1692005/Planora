import React, { useState } from "react";
import "./App.css";
import "aos/dist/aos.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import AdminPage from "./Pages/AdminPage";
import Login from "./Pages/Login";
import ForgotPassword from "./components/ForgotPassword";

function AppWrapper() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AdminPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
      <ToastContainer position="top-right" autoClose={4000} />
    </Router>
  );
}
