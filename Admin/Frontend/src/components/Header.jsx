import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  User,
  Home,
  Users,
  Calendar,
  CreditCard,
  BarChart3,
  Settings,
  ChevronDown,
  TrendingUp,
  DollarSign,
  UserCheck,
  Star,
  Mail,
  Phone,
  MapPin,
  Clock,
  Plus,
  Zap,
  LogOut,
  Inbox,
  MessageCircle,
  MessageCircleCode,
  MessageCircleReplyIcon,
} from "lucide-react";
import logo from "../assets/evenuefywhitelogowithoutbackgroound.png";
import { Link } from "react-router-dom";

const Header = ({
  activeTab,
  setActiveTab,
  menuOpen,
  setMenuOpen,
  headerRef,
  dropdownRef,
  handleLogOut,
  setSearchInput
}) => {
  // Navigation Items
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "users", label: "Users", icon: Users },
    { id: "events", label: "Events", icon: Calendar },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Simplified color theme mapping
  const colorThemes = {
    dashboard: {
      primary: "#a855f7",
      secondary: "#9333ea",
      accent: "#c084fc",
      glow: "rgba(168, 85, 247, 0.3)",
    },
    users: {
      primary: "#ec4899",
      secondary: "#db2777",
      accent: "#f472b6",
      glow: "rgba(236, 72, 153, 0.3)",
    },
    events: {
      primary: "#f97316",
      secondary: "#ea580c",
      accent: "#fb923c",
      glow: "rgba(249, 115, 22, 0.3)",
    },
    payments: {
      primary: "#3b82f6",
      secondary: "#2563eb",
      accent: "#60a5fa",
      glow: "rgba(59, 130, 246, 0.3)",
    },
    reports: {
      primary: "#8b5cf6",
      secondary: "#7c3aed",
      accent: "#a78bfa",
      glow: "rgba(139, 92, 246, 0.3)",
    },
    settings: {
      primary: "#64748b",
      secondary: "#475569",
      accent: "#94a3b8",
      glow: "rgba(100, 116, 139, 0.3)",
    },
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    localStorage.setItem("adminActiveTab", tabId);
    setTimeout(() => setMenuOpen(false), 500);
    setTimeout(() => setShowProfileMenu(false), 500);
  };

  return (
    <header
      ref={headerRef}
      className="tw-sticky tw-py-6 tw-top-0 tw-z-50 tw-backdrop-blur-xl tw-bg-[#0f0f0f]/95 tw-border-b tw-border-white/10"
    >
      <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-purple-500/5 tw-via-transparent tw-to-[#0f0f0f]/5 " />

      <div className="tw-relative tw-max-w-8xl tw-mx-auto tw-px-6 2xl:tw-px-8">
        <div className="tw-flex tw-items-center tw-justify-between tw-h-20">
          {/* Logo */}
          <motion.div
            className="tw-flex tw-items-center tw-gap-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <div className="tw-relative tw-group">
              <Link
                to="/"
                className="navbar-brand logo-container"
                style={{ marginRight: "60px" }}
              >
                <span>
                  <img
                    src={logo}
                    height={"75px"}
                    className="logo-image"
                    style={{
                      filter: "brightness(0) invert(1)",
                      transition: "all 0.3s ease",
                      
                    }}
                  />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* Search */}
          <div className="tw-flex-1 tw-max-w-2xl tw-mx-8">
            <div className="tw-relative tw-group">
              <div className="tw-flex tw-items-center tw-bg-[#1a1a1a] tw-rounded-xl tw-border tw-border-white/10 tw-h-12 group-focus-within:tw-border-purple-400/50 tw-transition-colors tw-duration-200">
                <div className="tw-px-4">
                  <Search className="tw-w-5 tw-h-5 tw-text-gray-400 group-focus-within:tw-text-purple-400 tw-transition-colors" />
                </div>
                <input
                  type="text"
                  onChange={(e)=>setSearchInput(e.target.value)}
                  placeholder="Search events, users, analytics..."
                  className="tw-bg-transparent tw-text-white tw-placeholder-gray-400 tw-outline-none tw-flex-1 tw-h-full tw-text-sm tw-border-none"
                  style={{ fontFamily: "DM Sans Bold" }}
                />
                <div className="tw-px-4 tw-border-l tw-border-white/10">
                  <div className="tw-px-2 tw-py-1 tw-bg-white/10 tw-rounded-md">
                    <span className="tw-text-xs tw-text-gray-400 tw-font-medium">
                      ⌘
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Actions */}
          <div className="tw-flex tw-items-center tw-gap-3">
            {/* Action Buttons */}

            {/* User Messages */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="tw-relative tw-p-3 tw-rounded-xl tw-bg-[#1a1a1a] tw-border tw-border-white/10 hover:tw-border-pink-400/30 hover:tw-bg-pink-500/10 tw-transition-all tw-duration-200"
              onClick={() => handleTabChange("AdminMessages")}
            >
              <Mail className="tw-w-6 tw-h-6 tw-text-gray-400 hover:tw-text-pink-400 tw-transition-colors" />
            </motion.button>

            {/* Profile */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="tw-flex tw-items-center tw-gap-3 tw-p-2 tw-pl-3 tw-rounded-xl tw-bg-[#1a1a1a] tw-border tw-border-white/10 hover:tw-border-purple-400/30 hover:tw-bg-purple-500/10 tw-transition-all tw-duration-200"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="tw-flex tw-items-center tw-gap-3">
                <div className="tw-w-10 tw-h-10 tw-bg-gradient-to-br tw-from-purple-500 tw-to-pink-500 tw-rounded-xl tw-flex tw-items-center tw-justify-center">
                  <User className="tw-w-5 tw-h-5 tw-text-white" />
                </div>
                <div className="tw-flex tw-flex-col tw-items-start">
                  <span className="tw-text-white tw-text-sm tw-font-semibold">
                    Admin
                  </span>
                  <div className="tw-flex tw-items-center tw-gap-2">
                    <div className="tw-w-2 tw-h-2 tw-bg-green-400 tw-rounded-full" />
                    <span className="tw-text-gray-400 tw-text-xs">Online</span>
                  </div>
                </div>
              </div>
              <ChevronDown className="tw-w-4 tw-h-4 tw-text-gray-400" />
            </motion.button>
            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="tw-absolute tw-top-20 tw-right-20 tw-w-64 tw-bg-[#1a1a1a] tw-border tw-border-[#2a2a2a] tw-rounded-2xl tw-shadow-xl tw-overflow-hidden tw-z-50 tw-font-dm-sans"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  {/* Profile Header */}
                  <div className="tw-p-5 tw-border-b tw-border-[#2a2a2a] tw-flex tw-flex-col tw-gap-1">
                    <div className="tw-text-white tw-font-semibold tw-text-lg">
                      EvenueFy
                    </div>
                    <div className="tw-text-[#c084fc] tw-text-sm">
                      evenuefy.verse@gmail.com
                    </div>
                    <div className="tw-text-[#4ade80] tw-text-xs">
                      December 2025
                    </div>
                  </div>

                  {/* Buttons Container */}
                  <div className="tw-flex tw-flex-col tw-gap-3 tw-p-3">
                    {/* Settings Button */}
                    <button
                      className="tw-relative tw-overflow-hidden tw-w-full tw-flex tw-items-center tw-gap-3 tw-px-5 tw-py-3 tw-rounded-2xl 
    tw-bg-[#7c3aed] tw-text-white tw-font-medium tw-shadow-md tw-transition-all tw-duration-500 tw-ease-in-out"
                      onClick={() => {
                        handleTabChange("settings");
                      }}
                    >
                      <span className="tw-relative tw-z-10 tw-flex tw-items-center tw-gap-3">
                        <Settings className="tw-w-5 tw-h-5 tw-transition-transform hover:tw-scale-110" />
                        Settings
                      </span>
                      <span
                        className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#ec4899] tw-opacity-0 
      hover:tw-opacity-100 tw-transition-opacity tw-duration-500 tw-ease-in-out"
                      ></span>
                    </button>

                    {/* Logout Button */}
                    <button
                      className="tw-relative tw-overflow-hidden tw-w-full tw-flex tw-items-center tw-gap-3 tw-px-5 tw-py-3 tw-rounded-2xl 
    tw-bg-[#ef4444] tw-text-white tw-font-medium tw-shadow-md tw-transition-all tw-duration-500 tw-ease-in-out"
                      onClick={()=>handleLogOut()}
                    >
                      <span className="tw-relative tw-z-10 tw-flex tw-items-center tw-gap-3">
                        <LogOut className="tw-w-5 tw-h-5 tw-transition-transform hover:tw-scale-110" />
                        Logout
                      </span>
                      <span
                        className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-[#f43f5e] tw-to-[#fb7185] tw-opacity-0 
      hover:tw-opacity-100 tw-transition-opacity tw-duration-500 tw-ease-in-out"
                      ></span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {/* Fixed Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className={`
                tw-p-3 tw-rounded-xl tw-border tw-transition-all tw-duration-300 tw-relative tw-overflow-hidden
                ${
                  menuOpen
                    ? "tw-bg-purple-500/15 tw-border-purple-400/50 tw-shadow-lg tw-shadow-purple-500/25"
                    : "tw-bg-[#1a1a1a] tw-border-white/10 hover:tw-border-purple-400/30 hover:tw-bg-purple-500/10"
                }
              `}
            >
              <motion.div
                animate={{
                  rotate: menuOpen ? 180 : 0,
                }}
                transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
              >
                <Menu
                  className={`tw-w-6 tw-h-6 tw-transition-colors tw-duration-300 ${
                    menuOpen ? "tw-text-purple-300" : "tw-text-gray-400"
                  }`}
                />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="tw-absolute tw-bottom-0 tw-left-0 tw-right-0 tw-h-px tw-bg-gradient-to-r tw-from-transparent tw-via-purple-500/30 tw-to-transparent" />

      {/* Fixed Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
              duration: 0.3,
            }}
            className="tw-absolute tw-top-full tw-left-0 tw-right-0 tw-z-40"
          >
            <div className="tw-max-w-7xl tw-mx-auto tw-px-6 tw-py-6">
              <motion.div
                className="tw-bg-[#111] tw-backdrop-blur-xl tw-rounded-3xl tw-border tw-border-white/10 tw-shadow-2xl tw-p-8 tw-relative tw-overflow-hidden"
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.98, opacity: 0 }}
              >
                <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-br tw-from-purple-500/3 tw-via-pink-500/2 tw-to-orange-500/3 tw-rounded-3xl" />

                <div className="tw-relative tw-grid tw-grid-cols-2 sm:tw-grid-cols-3 md:tw-grid-cols-4 lg:tw-grid-cols-6 tw-gap-6">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const theme = colorThemes[item.id] || colorThemes.dashboard;

                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => handleTabChange(item.id)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        className={`
                          tw-relative tw-group tw-flex tw-flex-col tw-items-center tw-p-6 tw-rounded-2xl tw-transition-all tw-duration-300 tw-border tw-overflow-hidden
                          ${
                            isActive
                              ? "tw-shadow-xl tw-transform tw-scale-105"
                              : "tw-bg-[#1a1a1a] tw-border-white/10 hover:tw-transform hover:tw-scale-105"
                          }
                        `}
                        style={{
                          backgroundColor: isActive
                            ? `${theme.primary}15`
                            : undefined,
                          borderColor: isActive
                            ? `${theme.primary}40`
                            : undefined,
                          boxShadow: isActive
                            ? `0 20px 25px -5px ${theme.glow}`
                            : undefined,
                        }}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Icon Container */}
                        <motion.div
                          className="tw-p-4 tw-rounded-xl tw-mb-3 tw-transition-all tw-duration-400 tw-z-10"
                          style={{
                            background: isActive
                              ? `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`
                              : "#2a2a2a",
                            boxShadow: isActive
                              ? `0 8px 16px ${theme.glow}`
                              : undefined,
                          }}
                          whileHover={{ rotate: [0, -5, 5, 0], scale: 1.1 }}
                        >
                          <Icon className="tw-w-6 tw-h-6 tw-text-white tw-drop-shadow-lg" />
                        </motion.div>

                        {/* Label */}
                        <span
                          className={`tw-text-sm tw-font-bold tw-transition-all tw-duration-300 tw-z-10 tw-text-center ${
                            isActive
                              ? "tw-text-white tw-drop-shadow-md"
                              : "tw-text-gray-300 group-hover:tw-text-white"
                          }`}
                        >
                          {item.label}
                        </span>

                        {/* Fixed Active Indicator */}
                        {isActive && (
                          <motion.div
                            className="tw-absolute tw-bottom-2 tw-flex tw-items-center tw-gap-1"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            key={`indicator-${item.id}`}
                          >
                            <motion.div
                              className="tw-w-2 tw-h-2 tw-rounded-full"
                              style={{ backgroundColor: theme.accent }}
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                            />
                            <motion.div
                              className="tw-w-8 tw-h-0.5 tw-rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${theme.primary} 0%, ${theme.accent} 100%)`,
                              }}
                            />
                            <motion.div
                              className="tw-w-2 tw-h-2 tw-rounded-full"
                              style={{ backgroundColor: theme.primary }}
                              animate={{ scale: [1.3, 1, 1.3] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                            />
                          </motion.div>
                        )}

                        {/* Shimmer effect for active items */}
                        {isActive && (
                          <motion.div
                            className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-transparent tw-via-white/10 tw-to-transparent tw-rounded-2xl"
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{
                              repeat: Infinity,
                              duration: 3,
                              ease: "linear",
                              repeatDelay: 1,
                            }}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Status Footer */}
                {/* <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="tw-relative tw-mt-10 tw-pt-6 tw-border-t tw-border-white/10"
                >
                  <div className="tw-flex tw-items-center tw-justify-between tw-text-sm">
                    <div className="tw-flex tw-items-center tw-gap-4">
                      <div className="tw-flex tw-items-center tw-gap-2">
                        <motion.div
                          className="tw-w-2.5 tw-h-2.5 tw-bg-green-400 tw-rounded-full tw-shadow-lg tw-shadow-green-400/50"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        />
                        <span className="tw-text-gray-300 tw-font-medium">
                          All systems operational
                        </span>
                      </div>
                      <div className="tw-w-px tw-h-4 tw-bg-white/20" />
                      <span className="tw-text-gray-500 tw-text-xs">
                        Last updated: 2 min ago
                      </span>
                    </div>

                    <div className="tw-flex tw-items-center tw-gap-3">
                      <div className="tw-px-3 tw-py-1.5 tw-bg-gradient-to-r tw-from-purple-500/15 tw-to-purple-500/20 tw-rounded-full tw-border tw-border-purple-400/25 tw-backdrop-blur-sm">
                        <span className="tw-text-purple-300 tw-text-xs tw-font-semibold">
                          Version 2.1.0
                        </span>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="tw-px-4 tw-py-2 tw-bg-gradient-to-r tw-from-orange-500/20 tw-to-pink-500/20 tw-rounded-full tw-border tw-border-orange-400/30 tw-text-orange-300 tw-text-xs tw-font-semibold tw-transition-all tw-duration-300"
                      >
                        What's New
                      </motion.button>
                    </div>
                  </div>
                </motion.div> */}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
