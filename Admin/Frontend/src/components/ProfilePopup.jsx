import React, { useState, useEffect, useRef } from "react";
import {
  X,
  User,
  Mail,
  Shield,
  MapPin,
  Clock,
  Building2,
  Briefcase,
  LogOut,
  Edit3,
  Upload,
  Sparkles,
  Crown,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

const InfoCard = ({ icon, label, value }) => (
  <div className="tw-bg-[#242424] tw-rounded-lg tw-p-4 tw-border tw-border-gray-800">
    <div className="tw-mb-2">{icon}</div>
    <span className="tw-text-gray-400 tw-text-sm tw-block tw-mb-1">
      {label}
    </span>
    <span className="tw-font-medium tw-text-white tw-text-sm tw-break-all">
      {value}
    </span>
  </div>
);

// Demo data for testing
const demoUser = {
  uname: "john_doe",
  email: "john.doe@example.com",
  gender: "Male",
  city: "Mumbai",
  createdAt: "2023-05-15T10:30:00Z",
  isBlocked: "0",
};

const demoOrganizer = {
  company_name: "TechEvents Pro",
  bussiness_email: "contact@techevents.com",
  gst_number: "27AABCU9603R1ZM",
  address: "123 Business District, Andheri East, Mumbai - 400069",
};

const ProfilePopup = ({
  isOpen = true,
  setIsProfilePanelOpen = () => {},
  selectedUser,
  handleToggleBlock,
  setProfileViewToggler,
}) => {
  const isReqSend = useRef(false);
  const [user, setUser] = useState(selectedUser || demoUser);
  const [organizer, setOrganizer] = useState(selectedUser || demoOrganizer);
  const [activeDeatilsCards, setActiveDeatilsCards] = useState("profile");
  const [isVisible, setIsVisible] = useState(false);

  const fetchOragnizerData = async () => {
    try {
      console.log(user._id);
      const res = await axios.get(`http://localhost:5000/organizer/fetchOne/${user._id}`, {
        withCredentials: true,
      });
      setOrganizer(res.data.organizer);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (selectedUser) {
      setUser(selectedUser);
    }
    if (!isReqSend.current && selectedUser?.isOrganizer) {
      fetchOragnizerData();
      isReqSend.current = true;
    }
  }, [selectedUser]);

  const onClose = () => {
    setIsProfilePanelOpen(false);
    setProfileViewToggler(false);
  };

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    }
    const handleEscape = (e) => {
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200);
  };

  // === Variants for fade-up animation ===
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6, // smoother sequence
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const renderProfileContent = () => (
    <motion.div initial="hidden" animate="show" variants={containerVariants}>
      <div className="tw-max-w-7xl tw-mx-auto ">
        <div className="tw-flex tw-flex-col lg:tw-flex-row tw-items-center lg:tw-items-start tw-gap-8 lg:tw-gap-12">
          {/* === Profile Picture === */}
          <motion.div
            variants={fadeUp}
            className="tw-flex tw-flex-col tw-items-center tw-gap-4 tw-mt-4"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="tw-w-40 tw-h-40 lg:tw-w-48 lg:tw-h-72 tw-rounded-3xl tw-overflow-hidden tw-border-4 tw-border-purple-500 tw-bg-[#1a1a1a] tw-shadow-2xl tw-relative group"
            >
              <motion.img
                // animate only after the image has loaded
                variants={fadeUp}
                initial="hidden"
                animate={"show"}
                src={`http://localhost:4000/${user?.profile_picture}`}
                alt="Profile"
                className="tw-w-full tw-h-full tw-object-cover"
                loading="lazy"
              />
              <label
                htmlFor="profilePic"
                className="tw-absolute tw-inset-0 tw-bg-black tw-bg-opacity-30 tw-rounded-full tw-flex tw-items-center tw-justify-center tw-opacity-0 group-hover:tw-opacity-100 tw-transition-all tw-cursor-pointer"
              />
            </motion.div>
          </motion.div>

          {/* === User Info === */}
          <motion.div
            variants={fadeUp}
            className="tw-flex-1 tw-text-center lg:tw-text-left"
          >
            {/* Username + Status + Logout */}
            <motion.div
              variants={fadeUp}
              className="tw-flex tw-flex-col lg:tw-flex-row lg:tw-items-center tw-justify-between tw-gap-4 tw-mb-3"
            >
              {/* Left side: Username + Status */}
              <motion.div
                variants={fadeUp}
                className="tw-flex tw-flex-wrap tw-items-center tw-gap-4"
              >
                <motion.h1
                  variants={fadeUp}
                  className="tw-text-3xl tw-font-bold tw-text-white"
                  style={{ fontFamily: "DM Sans ExtraBold" }}
                >
                  @{user.uname}
                </motion.h1>

                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className={`tw-inline-flex tw-items-center tw-gap-2 tw-px-4 tw-py-2 tw-rounded-full tw-text-sm tw-font-semibold tw-border ${
                    user.isBlocked
                      ? "tw-bg-red-900/20 tw-text-red-300 tw-border-red-800"
                      : "tw-bg-green-900/20 tw-text-green-300 tw-border-green-800"
                  }`}
                >
                  <Shield className="tw-w-4 tw-h-4" />
                  {user.isBlocked ? "Blocked Account" : "Active Account"}
                </motion.span>
              </motion.div>

              {/* Right side: BLock/Unblock Button */}
              <motion.button
                key={user.isBlocked}
                whileHover={{
                  scale: 1.05,
                  boxShadow: user.isBlocked
                    ? "0 8px 25px rgba(34, 197, 94, 0.3)"
                    : "0 8px 25px rgba(239, 68, 68, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleToggleBlock(user._id, user.isBlocked)}
                className={`tw-mx-3 tw-text-white tw-px-4 tw-py-2 tw-rounded-full tw-font-medium tw-shadow-lg tw-flex tw-items-center tw-gap-2 tw-border tw-transition-all tw-duration-300 tw-text-sm ${
                  user.isBlocked
                    ? "tw-bg-gradient-to-r tw-from-green-600 tw-to-green-500 hover:tw-from-green-700 hover:tw-to-green-600 tw-border-green-500/50 hover:tw-border-green-400"
                    : "tw-bg-gradient-to-r tw-from-red-600 tw-to-red-500 hover:tw-from-red-700 hover:tw-to-red-600 tw-border-red-500/50 hover:tw-border-red-400"
                }`}
              >
                <Shield className="tw-w-4 tw-h-4" />
                <span className="tw-hidden sm:tw-inline">
                  {user.isBlocked ? "Unblock" : "Block"}
                </span>
              </motion.button>
            </motion.div>

            {/* Details Grid */}
            <AnimatePresence mode="wait">
              {activeDeatilsCards === "profile" ? (
                <>
                  <motion.div
                    key="profile-cards"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-6 tw-text-gray-300 tw-mb-8"
                  >
                    <InfoCard
                      icon={
                        <Mail className="tw-w-5 tw-h-5 tw-text-purple-400" />
                      }
                      label="Email"
                      value={user.email}
                    />
                    <InfoCard
                      icon={<User className="tw-w-5 tw-h-5 tw-text-pink-400" />}
                      label="Gender"
                      value={user.gender}
                    />
                    <InfoCard
                      icon={
                        <MapPin className="tw-w-5 tw-h-5 tw-text-yellow-400" />
                      }
                      label="City"
                      value={user.city}
                    />
                    <InfoCard
                      icon={
                        <Clock className="tw-w-5 tw-h-5 tw-text-green-400" />
                      }
                      label="Member Since"
                      value={new Date(user.createdAt).toLocaleDateString()}
                    />
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    key="organizer-cards"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-6 tw-text-gray-300 tw-mb-8"
                  >
                    <InfoCard
                      icon={
                        <Building2 className="tw-w-5 tw-h-5 tw-text-purple-400" />
                      }
                      label="Company"
                      value={organizer.company_name}
                    />
                    <InfoCard
                      icon={<Mail className="tw-w-5 tw-h-5 tw-text-pink-400" />}
                      label="Business Email"
                      value={organizer.bussiness_email}
                    />
                    <InfoCard
                      icon={
                        <Shield className="tw-w-5 tw-h-5 tw-text-yellow-400" />
                      }
                      label="GST Number"
                      value={organizer.gst_number}
                    />
                    <InfoCard
                      icon={
                        <MapPin className="tw-w-5 tw-h-5 tw-text-green-400" />
                      }
                      label="Business Address"
                      value={organizer.address}
                    />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            {selectedUser?.isOrganizer &&<motion.div
              variants={fadeUp}
              className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-4 tw-justify-center lg:tw-justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="tw-bg-gradient-to-r tw-from-purple-600 tw-to-purple-500 hover:tw-from-purple-700 hover:tw-to-purple-600 tw-text-white tw-px-8 tw-py-3 tw-rounded-lg tw-font-semibold tw-shadow-xl tw-flex tw-items-center tw-gap-2"
                onClick={() => setActiveDeatilsCards("profile")}
              >
                <User className="tw-w-5 tw-h-5" />
                View User Details
              </motion.button>

              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="tw-bg-transparent tw-border-2 tw-border-pink-500 tw-text-pink-400 hover:tw-bg-pink-500 hover:tw-text-white tw-px-8 tw-py-3 tw-rounded-lg tw-font-semibold tw-flex tw-items-center tw-gap-2"
                onClick={() => setActiveDeatilsCards("organizer")}
              >
                <Crown className="tw-w-5 tw-h-5" />
                View Organizer Details
              </motion.div>
            </motion.div>}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  if (!isOpen) return null;

  return (
    <div
      className={`tw-fixed tw-inset-0 tw-z-50 tw-flex tw-items-center tw-justify-center tw-p-4 tw-transition-all tw-duration-300 ${
        isVisible
          ? "tw-backdrop-blur-md tw-bg-black/70"
          : "tw-backdrop-blur-0 tw-bg-black/0"
      }`}
    >
      <div className="tw-fixed tw-inset-0" onClick={handleClose} />

      <div
        className={`tw-relative tw-w-full tw-max-w-6xl tw-bg-[#1a1a1a] tw-rounded-3xl tw-shadow-2xl tw-border tw-border-gray-800/50 tw-backdrop-blur-xl tw-transform tw-transition-all tw-duration-500 tw-overflow-hidden ${
          isVisible
            ? "tw-scale-100 tw-opacity-100 tw-translate-y-0"
            : "tw-scale-95 tw-opacity-0 tw-translate-y-8"
        }`}
        style={{
          //   background: "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)",
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(139, 92, 246, 0.1)",
        }}
      >
        {/* Decorative Elements */}
        <div className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-1 tw-bg-gradient-to-r tw-from-purple-600 tw-to-purple-500 tw-rounded-t-3xl"></div>

        {/* Header */}
        <div className="tw-flex tw-items-center tw-justify-between tw-pt-6 tw-px-6 lg:tw-px-8 tw-border-b tw-border-gray-800/30">
          <div className="tw-flex tw-items-center tw-space-x-3">
            <div className="tw-w-12 tw-h-12 tw-bg-gradient-to-br tw-from-purple-600 tw-to-purple-500 tw-rounded-2xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-purple-500/25">
              <Sparkles className="tw-w-6 tw-h-6 tw-text-white" />
            </div>
            <div>
              <h2
                className="tw-text-3xl tw-mt-5 tw-font-bold tw-text-white tw-flex tw-items-center tw-space-x-3"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                <span>Profile Information</span>
              </h2>
              <p
                className="tw-text-[#9ca3af] tw-text-base tw-flex tw-items-center tw-space-x-2 -tw-mt-5"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                <span>Account Details</span>
                <span className="tw-w-2 tw-h-2 tw-bg-[#22c55e] tw-rounded-full tw-animate-pulse"></span>
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="tw-w-12 tw-h-12 tw-bg-white/10 tw-backdrop-blur-sm tw-border-0 tw-text-gray-300 tw-hover:text-white tw-hover:bg-white/20 tw-rounded-2xl tw-transition-all tw-duration-300 tw-group tw-flex tw-items-center tw-justify-center tw-shadow-lg hover:tw-shadow-xl tw-transform hover:tw-scale-105"
          >
            <X className="tw-w-5 tw-h-5 tw-group-hover:tw-rotate-90 tw-transition-transform tw-duration-300" />
          </button>
        </div>

        {/* Main Content - Landscape Layout */}
        <div className="tw-flex tw-flex-col lg:tw-flex-row tw-h-[385px]">
          <div className="tw-flex-1 tw-p-6 lg:tw-p-8">
            <div className="tw-h-full tw-flex tw-flex-col">
              {/* Content */}
              <div className="tw-flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="tw-w-full"
                  >
                    {renderProfileContent()}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="tw-absolute tw-bottom-0 tw-left-0 tw-w-full tw-h-1 tw-bg-gradient-to-r tw-from-purple-600 tw-to-purple-500 tw-rounded-t-3xl"></div>
      </div>
    </div>
  );
};

export default ProfilePopup;
