import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import DashboardContent from "../components/DashboardContent";
import UsersContent from "../components/UsersContent";
import EventsContent from "../components/EventsContent";
import PaymentsContent from "../components/PaymentsContent";
import ReportsContent from "../components/ReportsContent";
import SettingsContent from "../components/SettingsContent";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AdminMessages from "../components/AdminMessages";

// Design Tokens
const designTokens = {
  colors: {
    backgrounds: {
      main: "#0f0f0f",
      secondary: "#1a1a1a",
      tertiary: "#111",
      hover: "#2a2a2a",
    },
    primary: "#a855f7",
    secondary: "#ec4899",
    accent: "#f97316",
    danger: "#ef4444",
    success: "#22c55e",
    text: {
      primary: "#ffffff",
      secondary: "#d1d5db",
      muted: "#9ca3af",
    },
  },
  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
  },
  borderRadius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
};

const PlanoraDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchInput, setSearchInput] = useState("");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const [profileData, setProfileData] = useState({
    name: "",
    username: "",
    role: "",
    email: "",
    phone: "",
    city: "",
    department: "",
    joinedDate: "",
    totalActions: 0,
    activeHours: "",
  });
  const checkAdminLogIn = async () => {
    try {
      const res = await axios.get("http://localhost:5000/Admin/isLogin", {
        withCredentials: true,
      });
      if (res.data.message === "Admin is already logged In") {
        localStorage.setItem("adminActiveTab", "dashboard");
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      navigate("/login");
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    const savedTab = localStorage.getItem("adminActiveTab");
    checkAdminLogIn();
    if (savedTab) {
      setActiveTab(savedTab);
    }
  }, []);
  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen) {
        const headerEl = headerRef.current;
        const dropdownEl = dropdownRef.current;
        if (headerEl && headerEl.contains(event.target)) {
          return;
        }
        if (dropdownEl && dropdownEl.contains(event.target)) {
          return;
        }
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const fetchData = async () => {
    try {
      const adminRes = await axios.get("http://localhost:5000/admin/fetchOne", {
        withCredentials: true,
      });
      setProfileData(adminRes.data.admin);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  const handleLogOut = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/admin/logout",
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res.data.message === "Logged out successfully") {
        navigate("/login");
      }
      toast.success(res.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardContent
            profileData={profileData}
            fetchData={fetchData}
            setActiveTab={setActiveTab}
            setIsEditingProfile={setIsEditingProfile}
          />
        );
      case "users":
        return <UsersContent searchInput={searchInput} />;
      case "events":
        return <EventsContent searchInput={searchInput} />;
      case "payments":
        return <PaymentsContent searchInput={searchInput} />;
      case "reports":
        return <ReportsContent />;
      case "settings":
        return (
          <SettingsContent
            profileData={profileData}
            setProfileData={setProfileData}
            isEditingProfile={isEditingProfile}
            setIsEditingProfile={setIsEditingProfile}
            fetchData={fetchData}
            handleLogOut={handleLogOut}
          />
        );
      case "AdminMessages":
        return <AdminMessages />;
      default:
        return (
          <DashboardContent
            profileData={profileData}
            fetchData={fetchData}
            setActiveTab={setActiveTab}
            setIsEditingProfile={setIsEditingProfile}
          />
        );
    }
  };

  return (
    <div className="tw-min-h-screen tw-bg-[#0f0f0f] tw-text-white">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        headerRef={headerRef}
        dropdownRef={dropdownRef}
        handleLogOut={handleLogOut}
        setSearchInput={setSearchInput}
      />

      <main className="tw-transition-all tw-duration-300">
        <div className="tw-max-w-7xl tw-mx-auto tw-px-6 tw-py-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default PlanoraDashboard;
