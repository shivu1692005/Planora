import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  Eye,
  Edit,
  X,
  Ticket,
  Star,
  Bell,
} from "lucide-react";
import EventCard from "./EventCard";
import { toast } from "react-toastify";
import axios from "axios";
import EachPageHeader from "./EachPageHeader";

// Main EventContent Component
const EventContent = ({ searchInput }) => {
  const isReqSend = useRef(false);
  const [Events, setEvents] = useState([]);
  const [selectedOrganizer, setSelectedOrganizer] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 12;

  const fetchEventsData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/event/fetchAll", {
        withCredentials: true,
      });
      setEvents(res.data.event);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (!isReqSend.current) {
      fetchEventsData();
      isReqSend.current = true;
    }
  }, []);

  // Extract unique organizers and categories
  const organizers = useMemo(() => {
    const uniqueOrganizers = [
      ...new Set(Events.map((e) => e.organizer_id.company_name)),
    ];
    return uniqueOrganizers.sort();
  }, [Events]);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(Events.map((e) => e.category_id.name)),
    ];
    return uniqueCategories.sort();
  }, [Events]);

  // Filter events
  const filteredEvents = useMemo(() => {
    return Events.filter((event) => {
      const matchesSearch = event.title
        .toLowerCase()
        .includes(searchInput.toLowerCase());
      const matchesOrganizer =
        selectedOrganizer === "all" ||
        event.organizer_id.company_name === selectedOrganizer;
      const matchesCategory =
        selectedCategory === "all" ||
        event.category_id.name === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || event.status === selectedStatus;
      return (
        matchesSearch && matchesOrganizer && matchesCategory && matchesStatus
      );
    });
  }, [
    Events,
    searchInput,
    selectedOrganizer,
    selectedCategory,
    selectedStatus,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentEvents = filteredEvents.slice(startIndex, endIndex);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchInput, selectedOrganizer, selectedCategory, selectedStatus]);

  // Event handlers
  const handleCancelEvent = async (eventId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/event/cancel/${eventId}`,
        {
          withCredentials: true,
        }
      );
      toast.success(res.data.message, {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      fetchEventsData();
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  return (
    <div
      className="tw-min-h-screen tw-bg-[#0f0f0f] tw-p-6 tw-pt-0 tw-text-white"
      style={{ fontFamily: "DM Sans Normal" }}
    >
      <div className="tw-max-w-[1600px] tw-mx-auto">
        {/* Header */}
        <EachPageHeader
          mainIcon={Calendar}
          badgeIcon={Star}
          title="Event Scheduling"
          titleIcon={Bell}
          description="Plan, organize, and track all your upcoming events"
        />

        {/* Filter Bar */}
        <div className="tw-bg-[#1a1a1a] tw-rounded-xl tw-p-6 tw-mb-8 tw-border tw-border-gray-800">
          <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-4">
            {/* Organizer Filter */}
            <div>
              <label className="tw-block tw-text-sm tw-font-semibold tw-text-gray-300 tw-mb-2">
                Filter by Organizer
              </label>
              <select
                value={selectedOrganizer}
                onChange={(e) => setSelectedOrganizer(e.target.value)}
                className="tw-w-full tw-bg-[#111] tw-border tw-border-gray-700 tw-rounded-lg tw-px-4 tw-py-3 tw-text-white focus:tw-outline-none focus:tw-border-purple-500 tw-transition-colors"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                <option value="all">All Organizers</option>
                {organizers.map((org) => (
                  <option key={org} value={org}>
                    {org}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="tw-block tw-text-sm tw-font-semibold tw-text-gray-300 tw-mb-2">
                Filter by Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="tw-w-full tw-bg-[#111] tw-border tw-border-gray-700 tw-rounded-lg tw-px-4 tw-py-3 tw-text-white focus:tw-outline-none focus:tw-border-purple-500 tw-transition-colors"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="tw-block tw-text-sm tw-font-semibold tw-text-gray-300 tw-mb-2">
                Filter by Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="tw-w-full tw-bg-[#111] tw-border tw-border-gray-700 tw-rounded-lg tw-px-4 tw-py-3 tw-text-white focus:tw-outline-none focus:tw-border-purple-500 tw-transition-colors"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                <option value="all">All Status</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Events Grid */}
        <AnimatePresence mode="wait">
          {currentEvents.length > 0 ? (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-3 xl:tw-grid-cols-3 tw-gap-6 tw-mb-8"
            >
              {currentEvents.map((event) => (
                <EventCard
                  key={event._id}
                  event={event}
                  handleCancelEvent={handleCancelEvent}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="tw-text-center tw-py-20"
            >
              <div className="tw-text-6xl tw-mb-4">🔍</div>
              <h3 className="tw-text-2xl tw-font-bold tw-text-white tw-mb-2">
                No Events Found
              </h3>
              <p className="tw-text-gray-400">
                Try adjusting your filters to find more events.
              </p>
            </motion.div>
          )}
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

export default EventContent;
