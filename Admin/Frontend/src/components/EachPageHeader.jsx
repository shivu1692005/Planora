import { Users, Settings, Shield, Calendar, Star, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EachPageHeader = ({
  mainIcon: MainIcon,
  badgeIcon: BadgeIcon,
  title,
  titleIcon: TitleIcon,
  description,
}) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition= {{duration: 0.5, ease: "easeOut"}}
        className="tw-flex tw-justify-between tw-items-center tw-mb-8"
      >
        <div className="tw-flex tw-items-center tw-space-x-4">
          <div className="tw-relative">
            <div className="tw-w-16 tw-h-16 tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#ec4899] tw-rounded-2xl tw-flex tw-items-center tw-justify-center tw-shadow-lg tw-shadow-purple-500/30">
              <MainIcon className="tw-w-8 tw-h-8 tw-text-white" />
            </div>
            <div className="tw-absolute -tw-top-2 -tw-right-2 tw-w-6 tw-h-6 tw-bg-[#facc15] tw-rounded-full tw-flex tw-items-center tw-justify-center tw-shadow-lg">
              <BadgeIcon className="tw-w-3 tw-h-3 tw-text-[#1a1a2e]" />
            </div>
          </div>
          <div>
            <h2
              className="tw-text-3xl tw-mt-5 tw-font-bold tw-text-white tw-flex tw-items-center tw-space-x-3"
              style={{ fontFamily: "Recoleta" }}
            >
              <span>{title}</span>
              <TitleIcon className="tw-w-6 tw-h-6 tw-text-[#a855f7]" />
            </h2>
            <p
              className="tw-text-[#9ca3af] tw-text-base tw-flex tw-items-center tw-space-x-2 -tw-mt-5"
              style={{ fontFamily: "DM Sans Normal" }}
            >
              <span>{description}</span>
              <span className="tw-w-2 tw-h-2 tw-bg-[#22c55e] tw-rounded-full tw-animate-pulse"></span>
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default EachPageHeader;
