import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, Users, Wallet, CheckCircle } from "lucide-react";

const EventCard2 = ({
  event,
  index,
  paidEvents,
  formatDate,
  formatCurrency,
  setSelectedEvent,
  setShowModal,
}) => {
  return (
    <>
      <motion.div
        key={event._id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scalḍe: 1.02, y: -8 }}
        className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-8 tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7] tw-transition-all tw-duration-300 tw-shadow-xl hover:tw-shadow-[#a855f7]/20"
      >
        {/* Event Header */}
        <div className="tw-mb-6">
          <h3
            className="tw-text-2xl tw-font-bold tw-text-white tw-mb-3"
            style={{ fontFamily: "DM Sans Bold" }}
          >
            {event.title}
          </h3>
          <div className="tw-flex tw-items-center tw-text-[#9ca3af] tw-text-sm tw-space-x-2">
            <Users className="tw-w-4 tw-h-4 tw-text-[#a855f7]" />
            <span>Organizer ID: {event.organizer_id}</span>
          </div>
        </div>

        {/* Event Details */}
        <div className="tw-space-y-3 tw-mb-6">
          <div className="tw-flex tw-items-center tw-text-[#d1d5db]">
            <Calendar className="tw-w-5 tw-h-5 tw-mr-3 tw-text-[#ec4899]" />
            <span className="tw-text-sm">
              {formatDate(event.event_start_date)} -{" "}
              {formatDate(event.event_end_date)}
            </span>
          </div>
          <div className="tw-flex tw-items-center tw-text-[#d1d5db]">
            <MapPin className="tw-w-5 tw-h-5 tw-mr-3 tw-text-[#f97316]" />
            <span className="tw-text-sm">{event.venue}</span>
          </div>
        </div>

        {/* Stats */}
        {event.bookings.length > 0 ? (
          <div className="tw-bg-[#111] tw-rounded-xl tw-p-6 tw-mb-6 tw-space-y-3 tw-border tw-border-[#1e1e1e]">
            <div className="tw-flex tw-justify-between tw-items-center">
              <span
                className="tw-text-[#9ca3af] tw-text-sm"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Total Bookings
              </span>
              <span
                className="tw-text-white tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                {event.ticketsSold} tickets
              </span>
            </div>
            <div className="tw-flex tw-justify-between tw-items-center">
              <span
                className="tw-text-[#9ca3af] tw-text-sm"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Total Revenue
              </span>
              <span
                className="tw-text-[#22c55e] tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                {formatCurrency(event.totalRevenue)}
              </span>
            </div>
            <div className="tw-flex tw-justify-between tw-items-center">
              <span
                className="tw-text-[#9ca3af] tw-text-sm"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Admin Commission (5%)
              </span>
              <span
                className="tw-text-[#a855f7] tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                {formatCurrency(event.commission)}
              </span>
            </div>
            <div className="tw-border-t tw-border-[#1e1e1e] tw-pt-3 tw-mt-3">
              <div className="tw-flex tw-justify-between tw-items-center">
                <span
                  className="tw-text-white tw-font-medium"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  Organizer Payout (95%)
                </span>
                <span
                  className="tw-text-[#ec4899] tw-font-bold tw-text-xl"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {formatCurrency(event.payout)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="tw-bg-[#111] tw-rounded-xl tw-p-8 tw-mb-6 tw-flex tw-flex-col tw-items-center tw-justify-center tw-text-center tw-border tw-border-[#1e1e1e]">
            <Wallet className="tw-w-14 tw-h-14 tw-text-[#2a2a2a] tw-mb-4" />
            <p
              className="tw-text-[#9ca3af] tw-text-sm"
              style={{ fontFamily: "DM Sans Normal" }}
            >
              No Bookings Found
            </p>
            <p className="tw-text-[#9ca3af]/60 tw-text-xs tw-mt-2">
              This event has no ticket sales yet
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="tw-flex tw-items-center tw-justify-between">
          {event.bookings.length > 0 ? (
            <>
              <button
                onClick={() => {
                  setSelectedEvent(event);
                  setShowModal(true);
                }}
                disabled={paidEvents.includes(event._id)}
                className={`tw-flex-1 tw-py-4 tw-px-6 tw-rounded-xl tw-font-semibold tw-transition-all tw-duration-300 tw-mr-4 ${
                  paidEvents.includes(event._id)
                    ? "tw-bg-[#252525] tw-text-[#a855f7] tw-cursor-not-allowed tw-shadow-white/25 tw-shadow-sm"
                    : "tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#9333ea] tw-text-white hover:tw-from-[#9333ea] hover:tw-to-[#7e22ce] tw-shadow-lg tw-shadow-[#a855f7]/40 hover:tw-shadow-[#a855f7]/60"
                }`}
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                {paidEvents.includes(event._id)
                  ? "Payment Released"
                  : "Pay Organizer"}
              </button>
              <div
                className={`tw-px-5 tw-py-4 tw-rounded-xl tw-flex tw-items-center tw-space-x-2 tw-border ${
                  paidEvents.includes(event._id)
                    ? "tw-bg-[#22c55e]/10 tw-text-[#22c55e] tw-border-[#22c55e]/30"
                    : "tw-bg-[#f97316]/10 tw-text-[#f97316] tw-border-[#f97316]/30"
                }`}
              >
                {paidEvents.includes(event._id) ? (
                  <>
                    <CheckCircle className="tw-w-5 tw-h-5" />
                    <span
                      className="tw-text-sm tw-font-semibold"
                      style={{ fontFamily: "DM Sans SemiBold" }}
                    >
                      Paid
                    </span>
                  </>
                ) : (
                  <>
                    <Calendar className="tw-w-5 tw-h-5" />
                    <span
                      className="tw-text-sm tw-font-semibold"
                      style={{ fontFamily: "DM Sans SemiBold" }}
                    >
                      Pending
                    </span>
                  </>
                )}
              </div>
            </>
          ) : (
            <div
              className="tw-w-full tw-text-center tw-py-4 tw-px-6 tw-bg-[#111] tw-rounded-xl tw-text-[#9ca3af] tw-text-sm tw-border tw-border-[#1e1e1e]"
              style={{ fontFamily: "DM Sans Normal" }}
            >
              No payments to process
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default EventCard2;
