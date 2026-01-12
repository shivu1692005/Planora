import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Reply, Clock, User, MessageSquare, Inbox } from "lucide-react";
import EachPageHeader from "./EachPageHeader";
import axios from "axios";
import { toast } from "react-toastify";

const AdminMessages = () => {
  const isReqSend = useRef(false);
  const [currentPage, setCurrentPage] = useState(1);
  const messagesPerPage = 5;

  // Demo data simulating backend API response
  const [messages, setMessages] = useState([]);

  // Pagination calculations
  const totalPages = Math.ceil(messages.length / messagesPerPage);
  const indexOfLastMessage = currentPage * messagesPerPage;
  const indexOfFirstMessage = indexOfLastMessage - messagesPerPage;
  const currentMessages = messages.slice(
    indexOfFirstMessage,
    indexOfLastMessage
  );

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Reply button handler - opens Gmail compose with pre-filled data
  const handleReply = (email, subject) => {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=Re: ${subject}`,
      "_blank"
    );
  };

  // Animation variants for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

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
      const res = await axios.get(
        "http://localhost:5000/contactMessages/fetchAll",
        {
          withCredentials: true,
        }
      );
      setMessages(res.data.contactMessages);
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

  return (
    <div className="tw-bg-[#0f0f0f] tw-min-h-screen tw-p-8">
      <div className="tw-max-w-6xl tw-mx-auto">
        <EachPageHeader
          mainIcon={Mail}
          badgeIcon={Inbox}
          title="User Messages"
          titleIcon={MessageSquare}
          description="View and manage all messages submitted by users through the Contact Us form."
        />

        {/* Messages Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="tw-space-y-5"
        >
          {messages.length === 0 ? (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-12 tw-text-center tw-shadow-lg"
            >
              <Mail className="tw-w-16 tw-h-16 tw-text-[#9ca3af] tw-mx-auto tw-mb-4" />
              <p
                className="tw-text-[#d1d5db] tw-text-lg"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                No messages yet
              </p>
            </motion.div>
          ) : (
            currentMessages.map((msg) => (
              <motion.div
                key={msg._id}
                variants={cardVariants}
                whileHover={{
                  boxShadow: "0 0 25px rgba(168, 85, 247, 0.3)",
                  scale: 1.01,
                  transition: { duration: 0.2 },
                }}
                className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a] tw-transition-all"
              >
                {/* User Info Section */}
                <div className="tw-flex tw-flex-wrap tw-items-start tw-justify-between tw-gap-4 tw-mb-4 tw-pb-4 tw-border-b tw-border-[#2a2a2a]">
                  <div className="tw-space-y-2">
                    <div className="tw-flex tw-items-center tw-gap-2">
                      <User className="tw-w-4 tw-h-4 tw-text-[#a855f7]" />
                      <span
                        className="tw-text-white tw-font-semibold tw-text-lg"
                        style={{ fontFamily: "DM Sans Normal" }}
                      >
                        {msg.name}
                      </span>
                    </div>
                    <div className="tw-flex tw-items-center tw-gap-2">
                      <Mail className="tw-w-4 tw-h-4 tw-text-[#9ca3af]" />
                      <span
                        className="tw-text-[#9ca3af] tw-text-sm"
                        style={{ fontFamily: "DM Sans Normal" }}
                      >
                        {msg.email}
                      </span>
                    </div>
                  </div>

                  <div
                    className="tw-flex tw-items-center tw-gap-2 tw-text-[#9ca3af] tw-text-sm"
                    style={{ fontFamily: "DM Sans Normal" }}
                  >
                    <Clock className="tw-w-4 tw-h-4" />
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Subject */}
                <h3
                  className="tw-text-white tw-font-semibold tw-text-xl tw-mb-3"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  {msg.subject}
                </h3>

                {/* Message Content */}
                <p
                  className="tw-text-[#d1d5db] tw-leading-relaxed tw-mb-6 tw-whitespace-pre-wrap"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  {msg.message}
                </p>

                {/* Reply Button */}
                <div className="tw-flex tw-justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleReply(msg.email, msg.subject)}
                    className="tw-bg-gradient-to-r tw-from-[#f97316] tw-to-[#ec4899] tw-text-white tw-px-5 tw-py-2.5 tw-rounded-full tw-flex tw-items-center tw-gap-2 tw-font-semibold tw-shadow-lg hover:tw-shadow-[0_0_20px_rgba(249,115,22,0.5)] tw-transition-all"
                    style={{ fontFamily: "DM Sans Normal" }}
                  >
                    <Reply className="tw-w-4 tw-h-4" />
                    Reply
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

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
                  color: currentPage === index + 1 ? "#fff" : "#9ca3af",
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
    </div>
  );
};

export default AdminMessages;
