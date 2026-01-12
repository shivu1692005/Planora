import React from "react";
import { motion } from "framer-motion";
import { Wallet } from "lucide-react";

const OrganizerPaymentConfirmation = ({selectedEvent,handlePaymentConfirm,formatCurrency,setShowModal}) => {
  return <>
    <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="tw-fixed tw-inset-0 tw-bg-black/80 tw-backdrop-blur-md tw-flex tw-items-center tw-justify-center tw-z-50 tw-p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ type: "spring", damping: 25 }}
              className="tw-bg-[#1a1a1a] tw-rounded-3xl tw-p-10 tw-max-w-md tw-w-full tw-border-2 tw-border-[#a855f7] tw-shadow-2xl tw-shadow-[#a855f7]/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tw-flex tw-items-center tw-justify-center tw-mb-8">
                <div className="tw-w-20 tw-h-20 tw-bg-gradient-to-br tw-from-[#a855f7] tw-to-[#ec4899] tw-rounded-2xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-[#a855f7]/50">
                  <Wallet className="tw-w-10 tw-h-10 tw-text-white" />
                </div>
              </div>

              <h3
                className="tw-text-3xl tw-font-bold tw-text-white tw-text-center tw-mb-3"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                Confirm Payment
              </h3>
              <p className="tw-text-[#9ca3af] tw-text-center tw-mb-8">
                Release payment to event organizer
              </p>

              <div className="tw-bg-[#111] tw-rounded-2xl tw-p-6 tw-mb-8 tw-space-y-4 tw-border tw-border-[#1e1e1e]">
                <div>
                  <p
                    className="tw-text-[#9ca3af] tw-text-sm tw-mb-2"
                    style={{ fontFamily: "DM Sans Normal" }}
                  >
                    Event
                  </p>
                  <p
                    className="tw-text-white tw-font-semibold tw-text-lg"
                    style={{ fontFamily: "DM Sans SemiBold" }}
                  >
                    {selectedEvent.title}
                  </p>
                </div>
                <div className="tw-border-t tw-border-[#1e1e1e] tw-pt-4 tw-space-y-3">
                  <div className="tw-flex tw-justify-between">
                    <span className="tw-text-[#9ca3af] tw-text-sm">
                      Total Revenue
                    </span>
                    <span
                      className="tw-text-white tw-font-semibold"
                      style={{ fontFamily: "DM Sans SemiBold" }}
                    >
                      {formatCurrency(selectedEvent.totalRevenue)}
                    </span>
                  </div>
                  <div className="tw-flex tw-justify-between">
                    <span className="tw-text-[#9ca3af] tw-text-sm">
                      Admin Commission (5%)
                    </span>
                    <span
                      className="tw-text-[#a855f7] tw-font-semibold"
                      style={{ fontFamily: "DM Sans SemiBold" }}
                    >
                      -{formatCurrency(selectedEvent.commission)}
                    </span>
                  </div>
                  <div className="tw-border-t tw-border-[#1e1e1e] tw-pt-3 tw-mt-3">
                    <div className="tw-flex tw-justify-between tw-items-center">
                      <span
                        className="tw-text-white tw-font-bold"
                        style={{ fontFamily: "DM Sans Bold" }}
                      >
                        Organizer Payout
                      </span>
                      <span
                        className="tw-text-[#ec4899] tw-font-bold tw-text-2xl"
                        style={{ fontFamily: "DM Sans Bold" }}
                      >
                        {formatCurrency(selectedEvent.payout)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tw-flex tw-space-x-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="tw-flex-1 tw-py-4 tw-px-6 tw-bg-[#111] hover:tw-bg-[#1e1e1e] tw-text-white tw-rounded-xl tw-font-semibold tw-transition-all tw-border tw-border-[#2a2a2a] hover:tw-border-[#ef4444]"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  Cancel
                </button>
                <button
                  onClick={handlePaymentConfirm}
                  className="tw-flex-1 tw-py-4 tw-px-6 tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#9333ea] hover:tw-from-[#9333ea] hover:tw-to-[#7e22ce] tw-text-white tw-rounded-xl tw-font-semibold tw-transition-all tw-shadow-lg tw-shadow-[#a855f7]/50 hover:tw-shadow-[#a855f7]/70"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  Confirm Payment
                </button>
              </div>
            </motion.div>
          </motion.div>
  </>;
};

export default OrganizerPaymentConfirmation;
