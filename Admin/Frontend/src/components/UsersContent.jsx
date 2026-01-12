import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Users,
  UserPlus,
  Settings,
  Shield,
  Crown,
  MapPin,
  Calendar,
  Mail,
  UserX,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "./GlassCard";
import GlowButton from "./GlowButton";
import axios from "axios";
import { toast } from "react-toastify";
import LoadingScreen from "./LoadingScreen";
import ProfilePopup from "./ProfilePopup";
import EachPageHeader from "./EachPageHeader";

const UsersContent = ({ searchInput }) => {
  // Demo data
  // const demoUsers = [
  //   {
  //     _id: "68d4f5e6abd9f2a5c7b2f6e1",
  //     uname: "Jariwala Shiv",
  //     email: "jariwalashivu1@gmail.com",
  //     gender: "Male",
  //     city: "Delhi",
  //     isOrganizer: true,
  //     isBlocked: false,
  //     createdAt: "2025-09-25T07:57:26.361Z",
  //   },
  //   {
  //     _id: "68d4fc5bfdfa69b031c6912d",
  //     uname: "Shymal",
  //     email: "shyamalvakharia66@gmail.com",
  //     gender: "Male",
  //     city: "Mumbai",
  //     isOrganizer: true,
  //     isBlocked: false,
  //     createdAt: "2025-09-25T08:24:59.924Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc02f",
  //     uname: "Rishin Mahatma",
  //     email: "rishinmahatma@gmail.com",
  //     gender: "Male",
  //     city: "Bangalore",
  //     isOrganizer: true,
  //     isBlocked: false,
  //     createdAt: "2025-09-26T09:09:38.282Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc030",
  //     uname: "Priya Sharma",
  //     email: "priya.sharma@gmail.com",
  //     gender: "Female",
  //     city: "Pune",
  //     isOrganizer: false,
  //     isBlocked: false,
  //     createdAt: "2025-09-26T10:15:30.282Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc031",
  //     uname: "Rahul Kumar",
  //     email: "rahul.kumar@gmail.com",
  //     gender: "Male",
  //     city: "Chennai",
  //     isOrganizer: false,
  //     isBlocked: true,
  //     createdAt: "2025-09-26T11:30:45.282Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc032",
  //     uname: "Anita Desai",
  //     email: "anita.desai@gmail.com",
  //     gender: "Female",
  //     city: "Kolkata",
  //     isOrganizer: true,
  //     isBlocked: false,
  //     createdAt: "2025-09-26T12:45:20.282Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc033",
  //     uname: "Vikram Singh",
  //     email: "vikram.singh@gmail.com",
  //     gender: "Male",
  //     city: "Jaipur",
  //     isOrganizer: false,
  //     isBlocked: false,
  //     createdAt: "2025-09-26T13:20:15.282Z",
  //   },
  //   {
  //     _id: "68d65852a79fe887c17bc034",
  //     uname: "Sneha Patel",
  //     email: "sneha.patel@gmail.com",
  //     gender: "Female",
  //     city: "Ahmedabad",
  //     isOrganizer: true,
  //     isBlocked: false,
  //     createdAt: "2025-09-26T14:45:30.282Z",
  //   },
  // ];
  const isReqSend = useRef(false);
  const [allUsers, setAllUsers] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [profileViewToggler, setProfileViewToggler] = useState(false);
  const usersPerPage = 5;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const fetchUsersData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/user/fetchAll", {
        withCredentials: true,
      });
      setAllUsers(res.data.users);
      setUsers(res.data.users);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (!isReqSend.current) {
      fetchUsersData();
      isReqSend.current = true;
    }
  }, []);

  // Memoize filtered users
  const filteredUsers = useMemo(() => {
    if (!searchInput) return allUsers; // if search is empty, return all users

    return allUsers.filter(
      (user) =>
        user.uname.toLowerCase().includes(searchInput.toLowerCase()) ||
        user.email.toLowerCase().includes(searchInput.toLowerCase()) ||
        user.city.toLowerCase().includes(searchInput.toLowerCase())
    );
  }, [allUsers, searchInput]);

  // Reset pagination when search changes
  useEffect(() => {
    setUsers(filteredUsers);
    setCurrentPage(1);
  }, [searchInput]);

  // Calculate pagination
  const totalPages = Math.ceil(users.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;
  const currentUsers = users.slice(startIndex, endIndex);

  // Handle page change
  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handleToggleBlock = async (user_id, isBlocked) => {
    try {
      const action = isBlocked ? false : true;
      const res = await axios.put(
        "http://localhost:5000/user/toggleBlock",
        { user_id, isBlocked: action },
        { withCredentials: true }
      );
      toast.success(res.data.message, {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      await fetchUsersData();
      if (selectedUser && selectedUser._id === user_id) {
        setSelectedUser((prev) => ({ ...prev, isBlocked: action }));
      }
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  // Handle view profile
  const handleViewProfile = (user) => {
    setSelectedUser(user);
    setProfileViewToggler(true);
  };

  // Variants for list (page transition)
  const listVariants = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
    exit: {
      opacity: 0,
      x: -50,
      transition: { duration: 0.25, ease: "easeIn" },
    },
  };

  return (
    <>
      <AnimatePresence>
        <motion.div
          className="tw-min-h-screen tw-bg-transparent tw-p-6 tw-pt-0"
          variants={listVariants}
          initial="hidden"
          animate="show"
          exit="hidden"
        >
          {isLoading && (
            <>
              <div className="tw-relative tw-w-auto tw-ml-7 tw-h-full tw-top-72 tw-right-4 -tw-translate-y-1/2 tw-z-50 tw-rounded-2xl tw-overflow-hidden">
                <div className="tw-bg-black/40 tw-rounded-2xl tw-pt-[20%] tw-pb-[30%] tw-shadow-lg">
                  <LoadingScreen msg="Loading Users Data" />
                </div>
              </div>
            </>
          )}
          <div
            className="tw-max-w-7xl tw-mx-auto tw-space-y-6"
            style={{ fontFamily: "DM Sans Normal" }}
          >
            {profileViewToggler && (
              <ProfilePopup
                selectedUser={selectedUser}
                setProfileViewToggler={setProfileViewToggler}
                handleToggleBlock={handleToggleBlock}
              />
            )}
            {/* Header */}
            <EachPageHeader
              mainIcon={Users}
              badgeIcon={Settings}
              title="User Management"
              titleIcon={Shield}
              description="Manage and monitor all registered users in your platform"
            />
            {users.length == 0 ? (
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-12 tw-text-center tw-shadow-lg"
              >
                <User className="tw-w-16 tw-h-16 tw-text-[#9ca3af] tw-mx-auto tw-mb-4" />
                <p
                  className="tw-text-[#d1d5db] tw-text-lg"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  No User found
                </p>
              </motion.div>
            ) : (
              <>
                {/* Users List */}
                <div className="tw-bg-gradient-to-r tw-from-[#1a1a1a] tw-to-[#1a1a1a]/5 tw-rounded-2xl tw-p-6 tw-border tw-border-[#3a3a4e]/30 tw-space-y-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage} // 👈 important: triggers page animation
                      variants={listVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      className="tw-space-y-4"
                    >
                      {currentUsers.map((user) => (
                        <motion.div
                          key={user._id}
                          style={{ willChange: "transform, opacity" }} // 👈 GPU hint
                          className="tw-p-6 tw-bg-gradient-to-r tw-from-[#1e1e2e]/5 tw-to-[#2a2a3e]/90 tw-rounded-2xl tw-border tw-border-[#3a3a4e]/50 tw-transition-all tw-duration-300 hover:tw-bg-gradient-to-r hover:tw-from-[#2a2a3e]/90 hover:tw-to-[#3a3a4e]/70 hover:tw-border-[#a855f7]/40 hover:tw-shadow-xl hover:tw-shadow-purple-500/20 hover:tw-transform hover:tw-scale-[1.02]"
                        >
                          <div className="tw-flex tw-items-center tw-justify-between">
                            {/* Left Section - User Profile */}
                            <div className="tw-flex tw-items-center tw-space-x-6 tw-flex-1 tw-max-w-md">
                              <div className="tw-relative tw-flex-shrink-0">
                                {/* Profile Picture */}
                                <div className="tw-w-16 tw-h-16 tw-rounded-2xl tw-overflow-hidden tw-flex tw-items-center tw-justify-center tw-font-bold tw-text-white tw-text-lg tw-shadow-lg tw-shadow-purple-500/30">
                                  <img
                                    src={`http://localhost:4000/${user.profile_picture}`}
                                    alt="Profile"
                                    className="tw-w-full tw-h-full tw-object-cover"
                                    loading="lazy"
                                  />
                                </div>
                                {user.isOrganizer && (
                                  <div className="tw-absolute -tw-top-2 -tw-right-2 tw-w-7 tw-h-7 tw-bg-gradient-to-r tw-from-[#facc15] tw-to-[#f59e0b] tw-rounded-full tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-yellow-500/30">
                                    <Crown className="tw-w-4 tw-h-4 tw-text-[#1a1a2e]" />
                                  </div>
                                )}
                              </div>
                              <div className="tw-min-w-0 tw-flex-1">
                                <h3
                                  className="tw-text-white tw-text-xl tw-font-bold tw-truncate"
                                  style={{ fontFamily: "DM Sans SemiBold" }}
                                >
                                  {user.uname}
                                </h3>
                                <div className="tw-flex tw-items-center -tw-mt-5 tw-space-x-4">
                                  <p
                                    className="tw-text-[#9ca3af] tw-text-sm tw-truncate"
                                    style={{ fontFamily: "DM Sans Normal" }}
                                  >
                                    {user.email}
                                  </p>
                                  <div className="tw-flex tw-items-center tw-space-x-2">
                                    <Calendar className="tw-w-4 tw-h-4 tw-text-[#a855f7]" />
                                    <span
                                      className="tw-text-[#d1d5db] tw-text-xs"
                                      style={{ fontFamily: "DM Sans Normal" }}
                                    >
                                      {new Date(
                                        user.createdAt
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Center Section - User Details */}
                            <div className="tw-flex tw-items-center tw-justify-center tw-space-x-8 tw-flex-1 tw-max-w-lg">
                              {/* Gender */}
                              <div className="tw-flex tw-flex-col tw-items-center tw-space-y-2">
                                <div className="tw-flex tw-items-center tw-space-x-2">
                                  <span className="tw-text-[#f472b6] tw-text-2xl">
                                    {user.gender === "Male" ? "♂" : "♀"}
                                  </span>
                                  <span
                                    className="tw-text-[#d1d5db] tw-text-sm tw-font-semibold"
                                    style={{ fontFamily: "DM Sans SemiBold" }}
                                  >
                                    {user.gender}
                                  </span>
                                </div>
                              </div>

                              {/* City */}
                              <div className="tw-flex tw-flex-col tw-items-center tw-space-y-2">
                                <div className="tw-flex tw-items-center tw-space-x-2">
                                  <MapPin className="tw-w-5 tw-h-5 tw-text-[#facc15]" />
                                  <span
                                    className="tw-text-[#d1d5db] tw-text-sm tw-font-semibold"
                                    style={{ fontFamily: "DM Sans SemiBold" }}
                                  >
                                    {user.city}
                                  </span>
                                </div>
                              </div>

                              {/* Role */}
                              <div className="tw-flex tw-flex-col tw-items-center tw-space-y-2">
                                <span
                                  className={`tw-px-4 tw-py-2 tw-rounded-xl tw-text-xs tw-font-bold tw-min-w-[100px] tw-text-center tw-transition-all tw-duration-300 ${
                                    user.isOrganizer
                                      ? "tw-bg-gradient-to-r tw-from-[#a855f7]/30 tw-to-[#ec4899]/20 tw-text-[#c084fc] tw-border tw-border-[#a855f7]/50 tw-shadow-lg tw-shadow-purple-500/30"
                                      : "tw-bg-gradient-to-r tw-from-[#374151]/60 tw-to-[#4b5563]/40 tw-text-[#9ca3af] tw-border tw-border-[#4b5563]/50"
                                  }`}
                                  style={{ fontFamily: "DM Sans SemiBold" }}
                                >
                                  {user.isOrganizer ? "Organizer" : "User"}
                                </span>
                              </div>

                              {/* Status */}
                              <div className="tw-flex tw-flex-col tw-items-center tw-space-y-2">
                                <div className="tw-flex tw-items-center tw-space-x-3">
                                  <div
                                    className={`tw-w-4 tw-h-4 tw-rounded-full tw-shadow-lg ${
                                      user.isBlocked
                                        ? "tw-bg-[#ef4444] tw-shadow-red-500/50 tw-animate-pulse"
                                        : "tw-bg-[#22c55e] tw-shadow-green-500/50 tw-animate-pulse"
                                    }`}
                                  ></div>
                                  <span
                                    className={`tw-text-sm tw-font-bold tw-min-w-[70px] ${
                                      user.isBlocked
                                        ? "tw-text-[#ef4444]"
                                        : "tw-text-[#4ade80]"
                                    }`}
                                    style={{ fontFamily: "DM Sans SemiBold" }}
                                  >
                                    {user.isBlocked ? "Blocked" : "Active"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Right Section - Actions */}
                            <div className="tw-flex tw-items-center tw-space-x-3 tw-flex-shrink-0">
                              <GlowButton
                                variant="primary"
                                size="small"
                                onClick={() => handleViewProfile(user)}
                              >
                                <div className="tw-flex tw-items-center tw-space-x-2">
                                  <Users className="tw-w-4 tw-h-4" />
                                  <span>View</span>
                                </div>
                              </GlowButton>

                              <GlowButton
                                variant={user.isBlocked ? "success" : "danger"}
                                size="small"
                                onClick={() =>
                                  handleToggleBlock(user._id, user.isBlocked)
                                }
                              >
                                <div className="tw-flex tw-items-center tw-space-x-2">
                                  <Shield className="tw-w-4 tw-h-4" />
                                  <span>
                                    {user.isBlocked ? "Unblock" : "Block"}
                                  </span>
                                </div>
                              </GlowButton>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="tw-flex tw-justify-center tw-items-center tw-gap-2 tw-mt-8">
                      {/* Prev Button */}
                      <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`tw-w-10 tw-h-10 tw-rounded-lg tw-text-2xl tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none ${
                          currentPage === 1
                            ? "tw-bg-gray-900 tw-text-gray-600 tw-cursor-not-allowed"
                            : "tw-bg-gray-900 hover:tw-bg-gray-800 tw-text-gray-100"
                        }`}
                      >
                        «
                      </button>

                      {/* Page Numbers with animation */}
                      {Array.from({ length: totalPages }, (_, index) => (
                        <motion.button
                          key={index + 1}
                          onClick={() => goToPage(index + 1)}
                          animate={{
                            scale: currentPage === index + 1 ? 1.1 : 1,
                            backgroundColor:
                              currentPage === index + 1 ? "#6b21a8" : "#1a1a1a",
                            color:
                              currentPage === index + 1 ? "#fff" : "#9ca3af",
                          }}
                          transition={{ duration: 0.3 }}
                          className="tw-w-10 tw-h-10 tw-rounded-lg tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none hover:tw-bg-gray-800"
                        >
                          {index + 1}
                        </motion.button>
                      ))}

                      {/* Next Button */}
                      <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`tw-w-10 tw-h-10 tw-rounded-lg tw-text-2xl tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none ${
                          currentPage === totalPages
                            ? "tw-bg-gray-900 tw-text-gray-600 tw-cursor-not-allowed"
                            : "tw-bg-gray-900 hover:tw-bg-gray-800 tw-text-gray-100"
                        }`}
                      >
                        »
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Summary Stats */}
            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-6">
              <div className="tw-bg-gradient-to-r tw-from-[#1e1e2e]/60 tw-to-[#2a2a3e]/40 tw-rounded-2xl tw-p-6 tw-border tw-border-[#3a3a4e]/30 tw-text-center">
                <div className="tw-text-2xl tw-font-bold tw-text-white tw-mb-2">
                  {users.filter((user) => !user.isBlocked).length}
                </div>
                <div className="tw-text-[#4ade80] tw-text-sm tw-font-semibold">
                  Active Users
                </div>
              </div>

              <div className="tw-bg-gradient-to-r tw-from-[#1e1e2e]/60 tw-to-[#2a2a3e]/40 tw-rounded-2xl tw-p-6 tw-border tw-border-[#3a3a4e]/30 tw-text-center">
                <div className="tw-text-2xl tw-font-bold tw-text-white tw-mb-2">
                  {users.filter((user) => user.isOrganizer).length}
                </div>
                <div className="tw-text-[#c084fc] tw-text-sm tw-font-semibold">
                  Organizers
                </div>
              </div>

              <div className="tw-bg-gradient-to-r tw-from-[#1e1e2e]/60 tw-to-[#2a2a3e]/40 tw-rounded-2xl tw-p-6 tw-border tw-border-[#3a3a4e]/30 tw-text-center">
                <div className="tw-text-2xl tw-font-bold tw-text-white tw-mb-2">
                  {users.length}
                </div>
                <div className="tw-text-[#9ca3af] tw-text-sm tw-font-semibold">
                  Total Users
                </div>
              </div>
            </div>

            {/* Pagination Info */}
            <div className="tw-text-center tw-text-[#9ca3af] tw-text-base tw-font-semibold tw-bg-gradient-to-r tw-from-[#1e1e2e]/50 tw-to-[#2a2a3e]/30 tw-rounded-xl tw-py-4 tw-px-6 tw-border tw-border-[#3a3a4e]/30">
              Showing {startIndex + 1}-{Math.min(endIndex, users.length)} of{" "}
              {users.length} users
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default UsersContent;
