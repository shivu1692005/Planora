import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  Calendar,
  Users,
  CheckCircle,
  Package,
  TrendingUp,
  IndianRupee,
  CreditCard,
  Settings,
  MapPin,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import EachPageHeader from "./EachPageHeader";
import LoadingScreen from "./LoadingScreen";
import EventCard2 from "./EventCard2";
import OrganizerPaymentConfirmation from "./OrganizerPaymentConfirmation";

const PaymentsContent = ({ searchInput }) => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [paidEvents, setPaidEvents] = useState([]);
  const [organizerPayment, setorganizerPayment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("pending");
  const [currentPage, setCurrentPage] = useState(1);
  const [isProcessing, setisProcessing] = useState(false);
  const eventsPerPage = 4;

  const eventNav = [
    { id: "all", label: "All Events", icon: Package },
    { id: "paid", label: "Paid Events", icon: CheckCircle },
    { id: "pending", label: "Pending Payments", icon: Calendar },
  ];

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/booking/fetchAll", {
        withCredentials: true,
      });
      await fetchorganizerPaymentData();
      processedEvents(res.data);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  const fetchorganizerPaymentData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/organizerPayment/fetchAll",
        {
          withCredentials: true,
        }
      );
      setorganizerPayment(res.data.organizerPayment);
      setPaidEvents(res.data.paidEvents);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  const processedEvents = async (mockData) => {
    const processedEvents = mockData.eventData.map((event) => {
      const eventBookings = mockData.Bookings.filter(
        (b) => b.event_id === event._id
      );
      const totalRevenue = eventBookings.reduce(
        (sum, b) => sum + b.total_amount,
        0
      );
      const commission = totalRevenue * 0.05;
      const payout = totalRevenue * 0.95;

      return {
        ...event,
        bookings: eventBookings,
        totalRevenue,
        commission,
        payout,
        ticketsSold: eventBookings.reduce((sum, b) => sum + b.quantity, 0),
      };
    });

    setEvents(processedEvents);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Reset to page 1 when tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const handlePaymentConfirm = async () => {
    try {
      setisProcessing(true);
      const res = await axios.post(
        "http://localhost:5000/organizerPayment/add",
        {
          organizer_id: selectedEvent.organizer_id,
          event_id: selectedEvent._id,
          paid_amount: selectedEvent.payout,
          commission_amount: selectedEvent.commission,
          total_amount: selectedEvent.totalRevenue,
          ticketsSold: selectedEvent.ticketsSold,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      setTimeout(() => {
        setisProcessing(false);
        toast.success(res.data.message, {
          style: { fontFamily: "DM Sans ExtraBold" },
        });
      }, 2500);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
    setShowModal(false);
    setSelectedEvent(null);
    fetchorganizerPaymentData();
  };

  const formatCurrency = (amount) => `₹${amount.toLocaleString("en-IN")}`;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalStats = events.reduce(
    (acc, event) => ({
      revenue: acc.revenue + event.totalRevenue,
      commission: acc.commission + event.commission,
      payout: acc.payout + event.payout,
    }),
    { revenue: 0, commission: 0, payout: 0 }
  );

  // Filter events by activeTab and searchInput
  const filteredEvents = events.filter((event) => {
    // Tab filter
    let matchesTab = true;
    if (activeTab === "paid")
      matchesTab = paidEvents.includes(event._id) && event.bookings.length > 0;
    if (activeTab === "pending")
      matchesTab = !paidEvents.includes(event._id) && event.bookings.length > 0;

    // Search filter
    const matchesSearch = searchInput
      ? event.title.toLowerCase().includes(searchInput.toLowerCase())
      : true;

    return matchesTab && matchesSearch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = filteredEvents.slice(
    indexOfFirstEvent,
    indexOfLastEvent
  );

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div
      className="tw-min-h-screen tw-bg-[#0f0f0f]"
      style={{ fontFamily: "DM Sans Normal, sans-serif" }}
    >
      <div className="tw-max-w-7xl tw-mx-auto tw-p-6 tw-pt-0">
        {/* Page Header */}
        {isProcessing && <LoadingScreen msg={"Processsing Payment"} />}

        <EachPageHeader
          mainIcon={Wallet}
          badgeIcon={IndianRupee}
          title="Payments Overview"
          titleIcon={Settings}
          description="Manage event bookings and release payments to organizers"
        />

        {/* Stats Cards */}
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-6 tw-mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-8 tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7] tw-transition-all tw-duration-300"
          >
            <div className="tw-flex tw-items-center tw-justify-between">
              <div>
                <p
                  className="tw-text-[#9ca3af] tw-text-sm tw-mb-2 tw-uppercase tw-tracking-wide"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Total Revenue
                </p>
                <p
                  className="tw-text-4xl tw-font-bold tw-text-white"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {formatCurrency(totalStats.revenue)}
                </p>
              </div>
              <div className="tw-w-14 tw-h-14 tw-bg-gradient-to-br tw-from-[#a855f7] tw-to-[#9333ea] tw-rounded-xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-[#a855f7]/30">
                <TrendingUp className="tw-w-7 tw-h-7 tw-text-white" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-8 tw-border tw-border-[#2a2a2a] hover:tw-border-[#ec4899] tw-transition-all tw-duration-300"
          >
            <div className="tw-flex tw-items-center tw-justify-between">
              <div>
                <p
                  className="tw-text-[#9ca3af] tw-text-sm tw-mb-2 tw-uppercase tw-tracking-wide"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Admin Commission (5%)
                </p>
                <p
                  className="tw-text-4xl tw-font-bold tw-text-white"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {formatCurrency(totalStats.commission)}
                </p>
              </div>
              <div className="tw-w-14 tw-h-14 tw-bg-gradient-to-br tw-from-[#ec4899] tw-to-[#f97316] tw-rounded-xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-[#ec4899]/30">
                <IndianRupee className="tw-w-7 tw-h-7 tw-text-white" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-8 tw-border tw-border-[#2a2a2a] hover:tw-border-[#22c55e] tw-transition-all tw-duration-300"
          >
            <div className="tw-flex tw-items-center tw-justify-between">
              <div>
                <p
                  className="tw-text-[#9ca3af] tw-text-sm tw-mb-2 tw-uppercase tw-tracking-wide"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Organizer Payout (95%)
                </p>
                <p
                  className="tw-text-4xl tw-font-bold tw-text-white"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {formatCurrency(totalStats.payout)}
                </p>
              </div>
              <div className="tw-w-14 tw-h-14 tw-bg-gradient-to-br tw-from-[#22c55e] tw-to-[#16a34a] tw-rounded-xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-[#22c55e]/30">
                <Wallet className="tw-w-7 tw-h-7 tw-text-white" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Tabs */}
        <div className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-border-b tw-border-gray-800 tw-sticky tw-top-0 tw-py-5 tw-z-40 tw-mb-10 tw-shadow-lg">
          <div className="tw-max-w-7xl tw-mx-auto tw-px-4 sm:tw-px-6 lg:tw-px-8">
            <div className="tw-flex tw-space-x-6 tw-overflow-x-auto tw-scrollbar-hide">
              {eventNav.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`tw-flex tw-items-center tw-gap-2 tw-py-3 tw-px-4 tw-rounded-lg tw-text-sm tw-font-medium tw-relative tw-border-none tw-outline-none
                            ${
                              isActive
                                ? "tw-text-purple-400 tw-bg-[#2a2a2a]"
                                : "tw-text-gray-400 tw-bg-[#222222] hover:tw-text-gray-200 hover:tw-bg-[#2a2a2a]"
                            }
                            tw-transition-colors tw-duration-300`}
                  >
                    <IconComponent className="tw-w-5 tw-h-5" />
                    {tab.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="tw-absolute tw-bottom-0 tw-left-3 tw-right-3 tw-h-0.5 tw-rounded-full"
                        style={{
                          borderBottom: "1px solid #a855f7",
                          boxShadow: "none",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Event Cards Grid */}
        {loading ? (
          <div className="tw-flex tw-items-center tw-justify-center tw-h-96">
            <div className="tw-animate-spin tw-rounded-full tw-h-16 tw-w-16 tw-border-t-2 tw-border-b-2 tw-border-[#a855f7]"></div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-h-96 tw-bg-[#1a1a1a] tw-rounded-2xl tw-border tw-border-[#2a2a2a]"
          >
            <Package className="tw-w-20 tw-h-20 tw-text-[#2a2a2a] tw-mb-4" />
            <h3
              className="tw-text-2xl tw-font-semibold tw-text-white tw-mb-2"
              style={{ fontFamily: "DM Sans SemiBold" }}
            >
              No Events Found
            </h3>
            <p className="tw-text-[#9ca3af]">
              {activeTab === "all"
                ? "There are no events with bookings yet"
                : activeTab === "paid"
                ? "No paid events found"
                : "No pending payments found"}
            </p>
          </motion.div>
        ) : (
          <>
            <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-8">
              {currentEvents.map((event, index) => (
                <EventCard2
                  event={event}
                  index={index}
                  paidEvents={paidEvents}
                  formatDate={formatDate}
                  formatCurrency={formatCurrency}
                  setSelectedEvent={setSelectedEvent}
                  setShowModal={setShowModal}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="tw-flex tw-justify-center tw-items-center tw-gap-2 tw-mt-12">
                {/* Prev Button */}
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`tw-w-10 tw-h-10 tw-rounded-lg tw-text-2xl tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none tw-transition-all tw-duration-200 ${
                    currentPage === 1
                      ? "tw-bg-[#1a1a1a] tw-text-gray-600 tw-cursor-not-allowed"
                      : "tw-bg-[#1a1a1a] hover:tw-bg-[#252525] tw-text-gray-100"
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
                        currentPage === index + 1 ? "#a855f7" : "#1a1a1a",
                      color: currentPage === index + 1 ? "#fff" : "#9ca3af",
                    }}
                    transition={{ duration: 0.3 }}
                    className="tw-w-10 tw-h-10 tw-rounded-lg tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none hover:tw-bg-[#252525] tw-transition-all tw-duration-200"
                  >
                    {index + 1}
                  </motion.button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`tw-w-10 tw-h-10 tw-rounded-lg tw-text-2xl tw-font-semibold tw-flex tw-items-center tw-justify-center tw-border-none tw-outline-none tw-transition-all tw-duration-200 ${
                    currentPage === totalPages
                      ? "tw-bg-[#1a1a1a] tw-text-gray-600 tw-cursor-not-allowed"
                      : "tw-bg-[#1a1a1a] hover:tw-bg-[#252525] tw-text-gray-100"
                  }`}
                >
                  »
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Payment Confirmation Modal */}
      <AnimatePresence>
        {showModal && selectedEvent && (
          <OrganizerPaymentConfirmation
            selectedEvent={selectedEvent}
            handlePaymentConfirm={handlePaymentConfirm}
            formatCurrency={formatCurrency}
            setShowModal={setShowModal}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentsContent;
