import React from "react";
import { motion } from "framer-motion";

const GlassCard = ({
  children,
  className = "",
  hover = true,
  variant = "default", // "default", "primary", "secondary", "danger", "success"
  glowEffect = false,
  ...props
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return {
          border: "tw-border-[#a855f7]/30",
          hoverBorder: "hover:tw-border-[#a855f7]/70",
          glow: "tw-shadow-[0_0_20px_rgba(168,85,247,0.15)]",
          hoverGlow: "hover:tw-shadow-[0_0_30px_rgba(168,85,247,0.25)]"
        };
      case "secondary":
        return {
          border: "tw-border-[#ec4899]/30",
          hoverBorder: "hover:tw-border-[#ec4899]/70",
          glow: "tw-shadow-[0_0_20px_rgba(236,72,153,0.15)]",
          hoverGlow: "hover:tw-shadow-[0_0_30px_rgba(236,72,153,0.25)]"
        };
      case "danger":
        return {
          border: "tw-border-[#ef4444]/30",
          hoverBorder: "hover:tw-border-[#ef4444]/70",
          glow: "tw-shadow-[0_0_20px_rgba(239,68,68,0.15)]",
          hoverGlow: "hover:tw-shadow-[0_0_30px_rgba(239,68,68,0.25)]"
        };
      case "success":
        return {
          border: "tw-border-[#22c55e]/30",
          hoverBorder: "hover:tw-border-[#22c55e]/70",
          glow: "tw-shadow-[0_0_20px_rgba(34,197,94,0.15)]",
          hoverGlow: "hover:tw-shadow-[0_0_30px_rgba(34,197,94,0.25)]"
        };
      default:
        return {
          border: "tw-border-[#2a2a2a]",
          hoverBorder: "hover:tw-border-[#a855f7]/50",
          glow: "",
          hoverGlow: "hover:tw-shadow-[0_0_20px_rgba(168,85,247,0.1)]"
        };
    }
  };

  const variantStyles = getVariantClasses();

  return (
    <motion.div
      className={`
        tw-relative tw-rounded-2xl tw-p-6 tw-font-['DM_Sans']
        tw-bg-[#1a1a1a] ${variantStyles.border}
        tw-backdrop-blur-xl tw-transition-all tw-duration-300
        ${hover ? variantStyles.hoverBorder : ""}
        ${glowEffect ? variantStyles.glow : ""}
        ${hover && glowEffect ? variantStyles.hoverGlow : ""}
        tw-overflow-hidden
        ${className}
      `}
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      whileTap={hover ? { scale: 0.98 } : {}}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20,
        mass: 0.8
      }}
      {...props}
    >
      {/* Animated gradient border overlay */}
      {hover && (
        <motion.div
          className="
            tw-absolute tw-inset-0 tw-rounded-2xl tw-pointer-events-none
            tw-opacity-0 hover:tw-opacity-100
            tw-transition-opacity tw-duration-500
          "
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <div className="
            tw-absolute tw-inset-[-1px] tw-rounded-2xl
            tw-bg-gradient-to-r tw-from-[#a855f7] tw-via-[#ec4899] tw-to-[#f97316]
            tw-opacity-40
          " />
          <div className="
            tw-absolute tw-inset-[1px] tw-rounded-2xl
            tw-bg-[#1a1a1a]
          " />
        </motion.div>
      )}

      {/* Subtle inner glow */}
      <div className="
        tw-absolute tw-inset-0 tw-rounded-2xl tw-pointer-events-none
        tw-bg-gradient-to-br tw-from-[#ffffff]/[0.02] tw-to-transparent
      " />

      {/* Noise texture overlay for glass effect */}
      <div className="
        tw-absolute tw-inset-0 tw-rounded-2xl tw-pointer-events-none
        tw-opacity-[0.015]
        tw-bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)]
        tw-bg-[length:20px_20px]
      " />

      {/* Content container with proper z-index */}
      <div className="tw-relative tw-z-20">
        {children}
      </div>

      {/* Floating particles effect (optional) */}
      {glowEffect && variant === "primary" && (
        <>
          <motion.div
            className="
              tw-absolute tw-top-4 tw-right-6 tw-w-1 tw-h-1
              tw-bg-[#a855f7] tw-rounded-full tw-opacity-60
            "
            animate={{
              y: [-2, 2, -2],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="
              tw-absolute tw-bottom-6 tw-left-8 tw-w-0.5 tw-h-0.5
              tw-bg-[#ec4899] tw-rounded-full tw-opacity-40
            "
            animate={{
              y: [2, -2, 2],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </>
      )}
    </motion.div>
  );
};

export default GlassCard;