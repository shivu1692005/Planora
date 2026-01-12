import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Shield, Zap } from "lucide-react";
import logo from "../assets/evenuefywhitelogowithoutbackgroound.png";
import bgVideo from "../assets/Login Background Video.mp4";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

const PlanoraLogin = () => {
  const navigate = useNavigate();
  const isReqSend = useRef(false);
  const passwordInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isForgetPassword, setIsForgetPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [backupPassword, setBackupPassword] = useState("");

  const checkAdminLogIn = async () => {
    try {
      const res = await axios.get("http://localhost:5000/Admin/isLogin", {
        withCredentials: true,
      });
      if (res.data.message === "Admin is already logged In") {
        toast.success(res.data.message, {
          style: { fontFamily: "DM Sans ExtraBold" },
        });
        localStorage.setItem("adminActiveTab", "dashboard");
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (!isReqSend.current) {
      checkAdminLogIn();
      isReqSend.current = true;
    }
  }, []);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const res = await axios.post(
          "http://localhost:5000/admin/login",
          values,
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true, // 🔑 allow cookies
          }
        );
        toast.success(res.data.message, {
          style: { fontFamily: "DM Sans ExtraBold" },
        });
        setSubmitting(false);
        resetForm();
        localStorage.setItem("adminActiveTab", "dashboard");
        navigate("/");
      } catch (error) {
        toast.error(error.response.data?.message || "Somthing Went Wrong!", {
          style: { fontFamily: "DM Sans ExtraBold" },
        });
        if (error.response.data?.email) {
          setEmail(error.response.data?.email);
          setIsForgetPassword(true);
        }
        console.log(error.response.data?.error || error.message);
      }
    },
  });

  // ✅ Backup modal control
  const openBackupModal = () => {
    setBackupPassword("");
    setShowBackupModal(true);
  };

  // ✅ Focus password input after modal opens
  useEffect(() => {
    if (showBackupModal && passwordInputRef.current) {
      // small delay to wait for animation / render
      const timer = setTimeout(() => {
        passwordInputRef.current.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [showBackupModal]);

  const handleBackupProceed = () => {
    if (backupPassword !== "Evenuefy123") {
      toast.error("Wrong password!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      return;
    }
    // Ensure same file selection still triggers change
    fileInputRef.current.value = "";
    fileInputRef.current.click();
    setShowBackupModal(false);
  };

  // Handler for importing backup
  const handleImportBackup = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      console.log("No file selected");
      return;
    }

    // Confirm before proceeding
    const confirmed = window.confirm(
      "WARNING: Importing a backup will replace all current data. This action cannot be undone. Do you want to proceed?"
    );

    if (!confirmed) {
      event.target.value = ""; // Reset file input
      return;
    }

    try {
      const formData = new FormData();
      formData.append("backupFile", file);
      toast.success("Importing backup. This may take a few moments.", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      const res = await axios.post(
        "http://localhost:5000/siteSettings/import",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      toast.success(res.data.message, {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    } finally {
      event.target.value = ""; // Reset file input
    }
  };

  return (
    <div
      className="tw-relative tw-w-full tw-h-screen tw-overflow-hidden"
      style={{ fontFamily: "DM Sans Normal" }}
    >
      {/* Video Background */}
      <div className="tw-absolute tw-inset-0 tw-z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="tw-w-full tw-h-full tw-object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        <div
          className="tw-absolute tw-inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(15, 15, 15, 0.85) 0%, rgba(26, 26, 26, 0.9) 100%)",
          }}
        ></div>
      </div>

      {/* Left Side - Branding */}
      <AnimatePresence>
        {showBackupModal && (
          <motion.div
            className="tw-fixed tw-inset-0 tw-flex tw-items-start tw-mt-3 tw-justify-center tw-bg-black/50 tw-z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ fontFamily: "DM Sans Normal" }}
          >
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="tw-bg-white tw-rounded-2xl tw-p-6 tw-w-[94.3%] tw-max-w-md tw-shadow-xl"
            >
              <h3 className="tw-text-lg tw-font-semibold">
                Restore Data Backup
              </h3>
              <p className="tw-text-sm tw-text-gray-600 tw-mt-2">
                Restoring a backup will overwrite all existing records with the
                selected data set. Please confirm to proceed with this
                irreversible action.
              </p>

              <input
                ref={passwordInputRef}
                type="password"
                placeholder="Enter Admin Password"
                value={backupPassword}
                onChange={(e) => setBackupPassword(e.target.value)}
                style={{ fontFamily: "DM Sans Normal" }}
                className="tw-mt-4 tw-w-[94.3%] tw-border tw-rounded-lg tw-px-3 tw-py-2 focus:tw-outline-none"
              />

              <div className="tw-flex tw-justify-end tw-gap-2 tw-mt-4">
                <button
                  onClick={() => setShowBackupModal(false)}
                  className=" tw-bg-slate-200 tw-border tw-px-4 tw-py-2 tw-border-none tw-rounded-lg"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleBackupProceed}
                  className="tw-bg-violet-600 tw-text-white tw-border-none tw-px-4 tw-py-2 tw-rounded-lg"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Proceed
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="tw-relative tw-z-10 tw-flex tw-min-h-screen">
        <motion.div
          className="tw-hidden lg:tw-flex tw-w-1/2 tw-flex-col tw-justify-center tw-items-center tw-px-12"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <img
              src={logo}
              height="150px"
              className="logo-image"
              style={{
                transition: "all 0.3s ease",
              }}
            />

            {/* <Shield
              className="tw-w-32 tw-h-32 tw-text-[#a855f7] tw-mb-8"
              strokeWidth={1.5}
            /> */}
          </motion.div>
          <h1
            className="tw-text-7xl tw-font-bold tw-text-white tw-mb-4 tw-text-center"
            style={{ fontFamily: "Recoleta" }}
          >
            EvenueFy
          </h1>
          <p
            className="tw-text-xl tw-text-[#9ca3af] tw-text-center tw-max-w-md tw-leading-relaxed"
            style={{ fontFamily: "DM Sans Normal" }}
          >
            Powerful admin dashboard for seamless event management and analytics
          </p>
          <div className="tw-flex tw-gap-6 tw-mt-12">
            <motion.div
              className="tw-flex tw-flex-col tw-items-center tw-gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="tw-w-16 tw-h-16 tw-rounded-2xl tw-bg-[#1a1a1a] tw-flex tw-items-center tw-justify-center tw-border tw-border-[#a855f7]">
                <Zap className="tw-w-8 tw-h-8 tw-text-[#a855f7]" />
              </div>
              <span
                className="tw-text-sm tw-text-[#9ca3af]"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Fast
              </span>
            </motion.div>
            <motion.div
              className="tw-flex tw-flex-col tw-items-center tw-gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="tw-w-16 tw-h-16 tw-rounded-2xl tw-bg-[#1a1a1a] tw-flex tw-items-center tw-justify-center tw-border tw-border-[#ec4899]">
                <Shield className="tw-w-8 tw-h-8 tw-text-[#ec4899]" />
              </div>
              <span
                className="tw-text-sm tw-text-[#9ca3af]"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Secure
              </span>
            </motion.div>
            <motion.div
              className="tw-flex tw-flex-col tw-items-center tw-gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="tw-w-16 tw-h-16 tw-rounded-2xl tw-bg-[#1a1a1a] tw-flex tw-items-center tw-justify-center tw-border tw-border-[#f97316]"
                onClick={() => openBackupModal()}
              >
                <ArrowRight className="tw-w-8 tw-h-8 tw-text-[#f97316]" />
              </div>
              <span
                className="tw-text-sm tw-text-[#9ca3af]"
                style={{ fontFamily: "DM Sans Normal" }}
              >
                Easy
              </span>
              {/* Hidden file input for import */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportBackup}
                className="tw-hidden"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <div className="tw-w-full lg:tw-w-1/2 tw-flex tw-items-center tw-justify-center tw-px-6 tw-py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="tw-w-full tw-max-w-md"
          >
            <div
              className="tw-bg-[#1a1a1a] tw-rounded-3xl tw-p-10 tw-shadow-2xl tw-border tw-border-[#2a2a2a]"
              style={{
                boxShadow:
                  "0 25px 60px rgba(0, 0, 0, 0.5), 0 0 100px rgba(168, 85, 247, 0.08)",
              }}
            >
              {/* Mobile Logo */}
              <div className="tw-block lg:tw-hidden tw-text-center tw-mb-8">
                <h1
                  className="tw-text-5xl tw-font-bold tw-text-white tw-mb-2"
                  style={{ fontFamily: "Recoleta" }}
                >
                  EvenueFy
                </h1>
              </div>

              {/* Header */}
              <div className="tw-mb-8">
                <h2
                  className="tw-text-3xl tw-font-bold tw-text-white tw-mb-2"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Welcome Back
                </h2>
                <p
                  className="tw-text-[#9ca3af] tw-text-sm"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Sign in to access your admin dashboard
                </p>
              </div>

              {/* Form */}
              <div className="tw-space-y-6">
                {/* Email */}
                <div>
                  <label
                    className="tw-block tw-text-sm tw-font-semibold tw-text-[#d1d5db] tw-mb-3"
                    style={{ fontFamily: "DM Sans Normal" }}
                  >
                    Email Address
                  </label>
                  <div className="tw-relative">
                    <Mail
                      className="tw-absolute tw-left-4 tw-top-1/2 tw-transform tw--translate-y-1/2 tw-w-5 tw-h-5 tw-pointer-events-none tw-transition-colors tw-duration-200"
                      style={{
                        color: focusedField === "email" ? "#a855f7" : "#6b7280",
                      }}
                    />
                    <input
                      type="email"
                      value={email}
                      {...formik.getFieldProps("email")}
                      onFocus={() => setFocusedField("email")}
                      onBlur={(e) => {
                        formik.handleBlur(e);
                        setFocusedField(null);
                      }}
                      placeholder="Enter your email"
                      className="tw-w-[83%] tw-h-14 tw-pl-12 tw-pr-4 tw-bg-[#111] tw-border-2 tw-rounded-2xl tw-text-white tw-text-base tw-transition-all tw-duration-300 focus:tw-outline-none"
                      style={{
                        fontFamily: "DM Sans Normal",
                        borderColor:
                          focusedField === "email" ? "#a855f7" : "#2a2a2a",
                        boxShadow:
                          focusedField === "email"
                            ? "0 0 0 4px rgba(168, 85, 247, 0.1)"
                            : "none",
                      }}
                    />
                  </div>
                  {formik.touched.email && formik.errors.email && (
                    <span className="tw-text-red-400 tw-text-sm tw-mt-1 tw-block">
                      {formik.errors.email}
                    </span>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    className="tw-block tw-text-sm tw-font-semibold tw-text-[#d1d5db] tw-mb-3"
                    style={{ fontFamily: "DM Sans Normal" }}
                  >
                    Password
                  </label>
                  <div className="tw-relative">
                    <Lock
                      className="tw-absolute tw-left-4 tw-top-1/2 tw-transform tw--translate-y-1/2 tw-w-5 tw-h-5 tw-pointer-events-none tw-transition-colors tw-duration-200"
                      style={{
                        color:
                          focusedField === "password" ? "#a855f7" : "#6b7280",
                      }}
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      {...formik.getFieldProps("password")}
                      onFocus={() => setFocusedField("password")}
                      onBlur={(e) => {
                        formik.handleBlur(e);
                        setFocusedField(null);
                      }}
                      onKeyDown={(e) =>
                        e.key === "Enter" && formik.handleSubmit()
                      }
                      placeholder="Enter your password"
                      className="tw-w-[72.2%] tw-h-14 tw-pl-12 tw-pr-14 tw-bg-[#111] tw-border-2 tw-rounded-2xl tw-text-white tw-text-base tw-transition-all tw-duration-300 focus:tw-outline-none"
                      style={{
                        fontFamily: "DM Sans Normal",
                        borderColor:
                          focusedField === "password" ? "#a855f7" : "#2a2a2a",
                        boxShadow:
                          focusedField === "password"
                            ? "0 0 0 4px rgba(168, 85, 247, 0.1)"
                            : "none",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="tw-absolute tw-right-3 tw-top-1/2 tw--translate-y-1/2 tw-bg-[#111] tw-rounded-full tw-p-1"
                      style={{ outline: "none", border: "none" }}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {showPassword ? (
                          <motion.div
                            key="eye-off"
                            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                            transition={{ duration: 0.3 }}
                          >
                            <EyeOff className="tw-w-5 tw-h-5 tw-text-gray-400 hover:tw-text-purple-400 tw-transition" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="eye"
                            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Eye className="tw-w-5 tw-h-5 tw-text-gray-400 hover:tw-text-purple-400 tw-transition" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                  {formik.touched.password && formik.errors.password && (
                    <span className="tw-text-red-400 tw-text-sm tw-mt-1 tw-block">
                      {formik.errors.password}
                    </span>
                  )}
                </div>

                {/* Forgot Password */}
                <div className="tw-flex tw-justify-end">
                  {isForgetPassword && (
                    <button
                      type="button"
                      className="tw-text-sm tw-text-purple-400 hover:tw-text-purple-300 tw-transition tw-bg-transparent tw-border-none tw-cursor-pointer"
                      onClick={() =>
                        navigate("/ForgotPassword", { state: { email } })
                      }
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                {/* Login Button */}
                <motion.button
                  type="button"
                  disabled={formik.isSubmitting}
                  onClick={formik.handleSubmit}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="tw-w-full tw-h-14 tw-rounded-2xl tw-text-white tw-font-bold tw-text-base tw-flex tw-items-center tw-justify-center tw-gap-2 tw-transition-all tw-duration-300 tw-mt-8"
                  style={{
                    fontFamily: "DM Sans Normal",
                    background:
                      "linear-gradient(135deg, #f97316 0%, #ec4899 100%)",
                    boxShadow:
                      "0 10px 30px rgba(249, 115, 22, 0.4), 0 0 50px rgba(236, 72, 153, 0.2)",
                  }}
                >
                  {formik.isSubmitting ? "Signing In..." : "Sign In"}
                  <ArrowRight className="tw-w-5 tw-h-5" />
                </motion.button>
              </div>

              {/* Footer */}
              <div className="tw-mt-5 -tw-mb-7 tw-pt-6 tw-border-t tw-border-[#2a2a2a] tw-text-center">
                <p
                  className="tw-text-xs tw-text-[#6b7280]"
                  style={{ fontFamily: "DM Sans Normal" }}
                >
                  Protected by enterprise-grade security
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PlanoraLogin;
