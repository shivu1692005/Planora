import React, { useState, useRef, useEffect } from "react";
import {
  ShieldCheck,
  Database,
  BarChart3,
  LogOut,
  Edit2,
  X,
  Save,
  Mail,
  Calendar,
  Activity,
  Clock,
  MapPin,
  User,
  Phone,
  Building2,
  Download,
  Upload,
} from "lucide-react";
import logo from "../assets/evenuefywhitelogowithoutbackgroound.png";
import { toast } from "react-toastify";
import axios, { Axios } from "axios";

const SettingsContent = ({
  profileData,
  setProfileData,
  fetchData,
  isEditingProfile,
  setIsEditingProfile,
  handleLogOut,
}) => {
  // Add this ref with your other state declarations
  const isPostBack = useRef(false);
  const fileInputRef = useRef(null);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const [editFormData, setEditFormData] = useState({ ...profileData });

  const handleEditProfile = () => {
    setEditFormData({ ...profileData });
    setIsEditingProfile(true);
  };

  const handleSaveProfile = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/admin/update",
        editFormData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      fetchData();
      toast.success(res.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setEditFormData({ ...profileData });
    setIsEditingProfile(false);
  };

  const handleInputChange = (field, value) => {
    setEditFormData((prev) => ({ ...prev, [field]: value }));
  };

  const fetchSiteSettings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/siteSettings/fetchAll",
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      setMaintenanceMode(res.data.MaintenanceMode);
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  useEffect(() => {
    if (!isPostBack.current) {
      fetchSiteSettings();
      isPostBack.current = true;
    }
  }, []);

  const handleMaintenanceModeToggle = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/siteSettings/MaintenanceMode/toggle",
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      fetchSiteSettings();
      toast.success(res.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
  };

  // Handler for exporting backup
  const handleExportBackup = async () => {
    try {
      const res = await axios.get("http://localhost:5000/siteSettings/export", {
        responseType: "blob", // Important for binary data
        withCredentials: true,
      });

      if (!res.data) throw new Error("Failed to export backup");
      else {
        const blob = new Blob([res.data], { type: "application/json" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `PlanoraDB_backup_${new Date()
          .toISOString()
          .replace("T", "-")}.json`;
        document.body.appendChild(link);
        link.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(link);
        toast.success("Database backup exported successfully!", {
          style: { fontFamily: "DM Sans ExtraBold" },
        });
      }
    } catch (error) {
      toast.error(error.response.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response.data?.error || error.message);
    }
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

      fetchData();
      fetchSiteSettings();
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
      className="tw-min-h-screen tw-bg-[#0f0f0f] tw-p-4 sm:tw-p-6 lg:tw-p-8 tw-font-sans"
      style={{ fontFamily: "DM Sans Normal" }}
    >
      <div className="tw-max-w-7xl tw-mx-auto tw-space-y-6">
        {/* Profile Section */}
        <div className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-shadow-2xl tw-shadow-black/60 tw-border tw-border-[#2a2a2a] tw-overflow-hidden">
          {!isEditingProfile ? (
            <>
              {/* Profile Header with Gradient Background */}
              <div className="tw-relative tw-h-40 -tw-mt-16 tw-bg-gradient-to-r tw-overflow-hidden"></div>

              <div className="tw-px-6 sm:tw-px-8 lg:tw-px-12 tw-pb-10">
                {/* Profile Content */}
                <div className="tw-flex tw-flex-col lg:tw-flex-row tw-items-start lg:tw-items-end tw-gap-6 -tw-mt-20 tw-relative">
                  {/* Avatar Section */}
                  <div className="tw-relative">
                    <div className="tw-w-40 tw-h-40 tw-rounded-3xl tw-border-[6px] tw-border-[#0f0f0f] tw-bg-gradient-to-br tw-from-[#3f0e65] tw-via-[#7433b0] tw-to-[#6c66d6] tw-flex tw-items-center tw-justify-center tw-text-6xl tw-font-black tw-text-white tw-shadow-2xl tw-shadow-[#a855f7]/50">
                      <img
                        src={logo}
                        height={"90px"}
                        className="logo-image"
                        style={{
                          filter: "brightness(0) invert(1)",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </div>
                    {/* Online Status Badge */}
                    <div className="tw-absolute tw-bottom-2 tw-right-2 tw-flex tw-items-center tw-gap-2 tw-bg-[#0f0f0f] tw-border-[3px] tw-border-[#22c55e] tw-rounded-full tw-px-3 tw-py-1.5 tw-shadow-xl tw-shadow-[#22c55e]/40">
                      <div className="tw-w-2.5 tw-h-2.5 tw-bg-[#22c55e] tw-rounded-full tw-animate-pulse"></div>
                      <span className="tw-text-xs tw-font-bold tw-text-[#22c55e]">
                        Active
                      </span>
                    </div>
                  </div>

                  {/* Name & Info Section */}
                  <div className="tw-flex-1 tw-space-y-4">
                    <div>
                      <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-3 tw-mb-2">
                        <h1 className="tw-text-4xl lg:tw-text-5xl tw-font-black tw-text-white">
                          <span className="tw-block -tw-mb-8">
                            {profileData.name}
                          </span>
                        </h1>
                        <span className="tw-inline-flex tw-mt-10 tw-ml-3 tw-items-center tw-gap-2 tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#9333ea] tw-text-white tw-text-sm tw-font-bold tw-px-4 tw-py-1.5 tw-rounded-full tw-shadow-lg tw-shadow-[#a855f7]/40">
                          <ShieldCheck size={16} />
                          {profileData.role}
                        </span>
                      </div>
                      <p className="tw-text-xl tw-text-[#9ca3af] tw-font-semibold tw-mb-1">
                        @{profileData.username}
                      </p>
                      <p className="tw-text-sm tw-text-[#6b7280]">
                        Member since {profileData.joinedDate}
                      </p>
                    </div>
                  </div>

                  {/* Edit Button */}
                  <button
                    onClick={handleEditProfile}
                    className="tw-w-full lg:tw-w-auto tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#9333ea] tw-text-white tw-rounded-xl tw-font-bold tw-px-8 tw-py-3.5 tw-transition-all tw-duration-300 hover:tw-brightness-110 hover:tw-scale-105 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-shadow-xl tw-shadow-[#a855f7]/40"
                  >
                    <Edit2 size={20} />
                    Edit Profile
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-5 tw-mt-10">
                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pb-3 tw-border tw-border-[#2a2a2a] tw-transition-all tw-duration-300 hover:tw-border-[#a855f7]/50 hover:tw-shadow-lg hover:tw-shadow-[#a855f7]/10">
                    <div className="tw-flex tw-items-center tw-gap-3 tw-mb-3">
                      <div className="tw-w-12 tw-h-12 tw-rounded-xl tw-bg-[#a855f7]/20 tw-flex tw-items-center tw-justify-center">
                        <Mail size={22} className="tw-text-[#a855f7]" />
                      </div>
                      <p className="tw-text-xs tw-font-bold tw-text-[#9ca3af] tw-uppercase tw-tracking-wider">
                        Email
                      </p>
                    </div>
                    <p className="tw-text-base tw-text-white tw-font-bold tw-truncate">
                      {profileData.email}
                    </p>
                  </div>

                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pb-3 tw-border tw-border-[#2a2a2a] tw-transition-all tw-duration-300 hover:tw-border-[#ec4899]/50 hover:tw-shadow-lg hover:tw-shadow-[#ec4899]/10">
                    <div className="tw-flex tw-items-center tw-gap-3 tw-mb-3">
                      <div className="tw-w-12 tw-h-12 tw-rounded-xl tw-bg-[#ec4899]/20 tw-flex tw-items-center tw-justify-center">
                        <Phone size={22} className="tw-text-[#ec4899]" />
                      </div>
                      <p className="tw-text-xs tw-font-bold tw-text-[#9ca3af] tw-uppercase tw-tracking-wider">
                        Phone
                      </p>
                    </div>
                    <p className="tw-text-base tw-text-white tw-font-bold">
                      {profileData.phone}
                    </p>
                  </div>

                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pb-3 tw-border tw-border-[#2a2a2a] tw-transition-all tw-duration-300 hover:tw-border-[#f97316]/50 hover:tw-shadow-lg hover:tw-shadow-[#f97316]/10">
                    <div className="tw-flex tw-items-center tw-gap-3 tw-mb-3">
                      <div className="tw-w-12 tw-h-12 tw-rounded-xl tw-bg-[#f97316]/20 tw-flex tw-items-center tw-justify-center">
                        <MapPin size={22} className="tw-text-[#f97316]" />
                      </div>
                      <p className="tw-text-xs tw-font-bold tw-text-[#9ca3af] tw-uppercase tw-tracking-wider">
                        City
                      </p>
                    </div>
                    <p className="tw-text-base tw-text-white tw-font-bold">
                      {profileData.city}
                    </p>
                  </div>

                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pb-3 tw-border tw-border-[#2a2a2a] tw-transition-all tw-duration-300 hover:tw-border-[#22c55e]/50 hover:tw-shadow-lg hover:tw-shadow-[#22c55e]/10">
                    <div className="tw-flex tw-items-center tw-gap-3 tw-mb-3">
                      <div className="tw-w-12 tw-h-12 tw-rounded-xl tw-bg-[#22c55e]/20 tw-flex tw-items-center tw-justify-center">
                        <Building2 size={22} className="tw-text-[#22c55e]" />
                      </div>
                      <p className="tw-text-xs tw-font-bold tw-text-[#9ca3af] tw-uppercase tw-tracking-wider">
                        Department
                      </p>
                    </div>
                    <p className="tw-text-base tw-text-white tw-font-bold">
                      {profileData.department}
                    </p>
                  </div>
                </div>

                {/* Additional Metrics */}
                <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-5 tw-mt-6">
                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pt-5 tw-pb-0 tw-border tw-border-[#2a2a2a]">
                    <div className="tw-flex tw-items-center tw-justify-between">
                      <div className="tw-flex tw-items-center tw-gap-4">
                        <div className="tw-w-14 tw-h-14 -tw-mt-4 tw-rounded-xl tw-bg-gradient-to-br tw-from-[#a855f7]/20 tw-to-[#ec4899]/20 tw-flex tw-items-center tw-justify-center">
                          <Activity size={28} className="tw-text-[#a855f7]" />
                        </div>
                        <div>
                          <p className="tw-text-xs tw-text-[#9ca3af] tw-font-bold tw-uppercase tw-tracking-wider -tw-mb-8">
                            Total Actions
                          </p>
                          <p className="tw-text-3xl tw-font-black tw-text-white tw-pt-2">
                            {profileData.totalActions.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="tw-text-[#22c55e] tw-text-sm tw-font-black tw-bg-[#22c55e]/10 tw-px-3 tw-py-1.5 tw-rounded-full">
                        +12%
                      </div>
                    </div>
                  </div>

                  <div className="tw-bg-[#0f0f0f] tw-rounded-2xl tw-p-5 tw-pt-5 tw-pb-0 tw-border tw-border-[#2a2a2a]">
                    <div className="tw-flex tw-items-center tw-gap-4">
                      <div className="tw-w-14 tw-h-14 -tw-mt-4 tw-rounded-xl tw-bg-gradient-to-br tw-from-[#f97316]/20 tw-to-[#ec4899]/20 tw-flex tw-items-center tw-justify-center">
                        <Clock size={28} className="tw-text-[#f97316]" />
                      </div>
                      <div>
                        <p className="tw-text-xs tw-text-[#9ca3af] tw-font-bold tw-uppercase tw-tracking-wider -tw-mb-8">
                          Active Hours
                        </p>
                        <p className="tw-text-3xl tw-font-black tw-text-white tw-pt-2">
                          {profileData.activeHours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Edit Profile Form */
            <div className="tw-p-6 sm:tw-p-8 lg:tw-p-12">
              <div className="tw-flex tw-items-start tw-justify-between tw-mb-8">
                <div>
                  <h2 className="tw-text-3xl tw-font-black tw-text-white tw-mb-2">
                    Edit Profile
                  </h2>
                  <p className="tw-text-base tw-text-[#9ca3af]">
                    Update your personal information and settings
                  </p>
                </div>
                <button
                  onClick={handleCancelEdit}
                  className="tw-w-11 tw-h-11 tw-rounded-xl tw-bg-[#2a2a2a] tw-text-[#9ca3af] hover:tw-text-white hover:tw-bg-[#3a3a3a] tw-transition-all tw-flex tw-items-center tw-justify-center tw-flex-shrink-0"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Form Fields */}
              <div className="tw-space-y-6 tw-mr-10">
                <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-10">
                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <User size={18} className="tw-text-[#a855f7]" />
                      Full Name
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="text"
                      value={editFormData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-pl-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <User size={18} className="tw-text-[#a855f7]" />
                      Username
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="text"
                      value={editFormData.username}
                      onChange={(e) =>
                        handleInputChange("username", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-pl-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="@username"
                    />
                  </div>
                </div>

                <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-10">
                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <Mail size={18} className="tw-text-[#a855f7]" />
                      Email Address
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="email"
                      value={editFormData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-pl-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <Phone size={18} className="tw-text-[#a855f7]" />
                      Phone Number
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="text"
                      value={editFormData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-pl-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-10">
                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <MapPin size={18} className="tw-text-[#a855f7]" />
                      City
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="text"
                      value={editFormData.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-pl-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="Your city"
                    />
                  </div>

                  <div>
                    <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                      <Building2 size={18} className="tw-text-[#a855f7]" />
                      Department
                    </label>
                    <input
                      style={{ fontFamily: "DM Sans Normal" }}
                      type="text"
                      value={editFormData.department}
                      onChange={(e) =>
                        handleInputChange("department", e.target.value)
                      }
                      className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-px-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                      placeholder="Department name"
                    />
                  </div>
                </div>

                <div>
                  <label className="tw-block tw-text-sm tw-font-bold tw-text-white tw-mb-3 tw-flex tw-items-center tw-gap-2">
                    <Clock size={18} className="tw-text-[#a855f7]" />
                    Active Hours
                  </label>
                  <input
                    style={{ fontFamily: "DM Sans Normal" }}
                    type="text"
                    value={editFormData.activeHours}
                    onChange={(e) =>
                      handleInputChange("activeHours", e.target.value)
                    }
                    className="tw-w-full tw-bg-[#0f0f0f] tw-outline-none tw-border tw-border-transparent tw-rounded-xl tw-px-5 tw-py-4 tw-text-white tw-text-base tw-font-semibold focus:tw-border-[#a855f7] focus:tw-outline-none tw-transition-all"
                    placeholder="e.g., 9:00 AM - 6:00 PM"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="tw-flex tw-flex-col sm:tw-flex-row tw-gap-4 tw-justify-end -tw-mb-5 tw-pt-8 tw-border-t tw-border-[#2a2a2a]">
                <button
                  onClick={handleCancelEdit}
                  className="tw-px-8 tw-py-4 tw-bg-[#2a2a2a] tw-text-white tw-rounded-xl tw-font-bold tw-text-base tw-transition-all hover:tw-bg-[#3a3a3a] hover:tw-scale-105"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="tw-px-8 tw-py-4 tw-bg-gradient-to-r tw-from-[#a855f7] tw-to-[#9333ea] tw-text-white tw-rounded-xl tw-font-bold tw-text-base tw-transition-all hover:tw-brightness-110 hover:tw-scale-105 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-shadow-xl tw-shadow-[#a855f7]/40"
                >
                  <Save size={20} />
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Maintenance Mode */}
        <div className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 sm:tw-p-8 tw-shadow-xl tw-shadow-black/40 tw-border tw-border-[#2a2a2a]">
          <h2 className="tw-text-white tw-font-black tw-text-2xl tw-mb-6 tw-flex tw-items-center tw-gap-3">
            <div className="tw-w-1.5 tw-h-8 tw-bg-gradient-to-b tw-from-[#a855f7] tw-to-[#ec4899] tw-rounded-full"></div>
            Maintenance Mode
          </h2>

          <div className="tw-flex tw-flex-col sm:tw-flex-row tw-items-start sm:tw-items-center tw-justify-between tw-gap-6">
            <div className="tw-flex-1">
              <p className="tw-text-white tw-font-bold tw-mb-2 tw-text-lg">
                Enable Maintenance Mode
              </p>
              <p className="tw-text-base tw-text-[#9ca3af]">
                Toggle to activate or deactivate system maintenance mode
              </p>
            </div>

            {/* Toggle Switch */}
            <button
              onClick={() => handleMaintenanceModeToggle()}
              className={`tw-relative tw-w-16 tw-h-9 tw-rounded-full tw-transition-all tw-duration-300 tw-flex tw-items-center tw-flex-shrink-0 tw-shadow-inner ${
                maintenanceMode
                  ? "tw-bg-[#22c55e] tw-shadow-[#22c55e]/30"
                  : "tw-bg-[#3a3a3a]"
              }`}
              aria-label="Toggle maintenance mode"
            >
              <div
                className={`tw-absolute tw-w-7 tw-h-7 -tw-ml-2 tw-bg-white tw-rounded-full tw-shadow-lg tw-transition-all tw-duration-300 tw-flex tw-items-center tw-justify-center ${
                  maintenanceMode ? "tw-translate-x-8" : "tw-translate-x-1"
                }`}
              >
                {maintenanceMode && (
                  <div className="tw-w-3 tw-h-3 tw-bg-[#22c55e] tw-rounded-full"></div>
                )}
              </div>
            </button>
          </div>

          <div className="tw-mt-6 tw-flex tw-items-center tw-gap-3 tw-bg-[#0f0f0f] tw-px-5 tw-py-4 tw-rounded-xl tw-border tw-border-[#2a2a2a]">
            <div
              className={`tw-w-3 tw-h-3 tw-rounded-full tw-shadow-lg ${
                maintenanceMode
                  ? "tw-bg-[#22c55e] tw-shadow-[#22c55e]/50 tw-animate-pulse"
                  : "tw-bg-[#9ca3af]"
              }`}
            ></div>
            <span className="tw-text-base tw-font-bold">
              <span className="tw-text-[#9ca3af]">Current Status:</span>{" "}
              <span
                className={
                  maintenanceMode ? "tw-text-[#22c55e]" : "tw-text-[#9ca3af]"
                }
              >
                {maintenanceMode ? "Active" : "Inactive"}
              </span>
            </span>
          </div>
        </div>

        {/* Backup Options Container with Background */}
        <div className="tw-bg-gradient-to-br tw-from-[#1a1a1a] tw-via-[#0f0f0f] tw-to-[#1a1a1a] tw-rounded-3xl tw-p-10 tw-border tw-border-[#2a2a2a]">
          <div className="tw-mb-8">
            <h2 className="tw-text-white tw-font-black tw-text-4xl tw-mb-3 tw-tracking-tight">
              Database Backup Options
            </h2>
            <p className="tw-text-[#9ca3af] tw-text-lg">
              Manage your database backups with export and import capabilities
            </p>
          </div>
          <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6">
            {/* Export Backup Card */}
            <div
              onClick={handleExportBackup}
              className="tw-group tw-relative tw-bg-gradient-to-br tw-from-[#1a1a1a] tw-to-[#0a0a0a] tw-rounded-2xl tw-p-6 tw-transition-all tw-duration-500 tw-cursor-pointer tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7] tw-overflow-hidden"
            >
              {/* Animated gradient overlay */}
              <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-br tw-from-[#a855f7]/0 tw-to-[#814ef8]/0 group-hover:tw-from-[#a855f7]/10 group-hover:tw-to-[#814ef8]/10 tw-transition-all tw-duration-500"></div>

              {/* Decorative circles */}
              <div className="tw-absolute -tw-top-10 -tw-right-10 tw-w-28 tw-h-28 tw-bg-[#a855f7]/5 tw-rounded-full tw-blur-2xl group-hover:tw-bg-[#a855f7]/10 tw-transition-all tw-duration-500"></div>
              <div className="tw-absolute -tw-bottom-6 -tw-left-6 tw-w-20 tw-h-20 tw-bg-[#ec4899]/5 tw-rounded-full tw-blur-2xl group-hover:tw-bg-[#ec4899]/10 tw-transition-all tw-duration-500"></div>

              <div className="tw-relative tw-z-10">
                {/* Icon Container */}
                <div className="tw-relative tw-mb-5">
                  <div className="tw-w-16 tw-h-16 tw-bg-gradient-to-br tw-from-[#a855f7] tw-via-[#814ef8] tw-to-[#9130db] tw-rounded-xl tw-flex tw-items-center tw-justify-center tw-shadow-2xl tw-shadow-[#a855f7]/30 tw-transition-all tw-duration-500 group-hover:tw-scale-110 group-hover:tw-rotate-6 group-hover:tw-shadow-[#a855f7]/50">
                    <Download
                      className="tw-text-white"
                      size={28}
                      strokeWidth={2.5}
                    />
                  </div>
                  {/* Small accent dot */}
                  <div className="tw-absolute -tw-top-1 -tw-right-1 tw-w-3.5 tw-h-3.5 tw-bg-[#22c55e] tw-rounded-full tw-border-2 tw-border-[#1a1a1a] tw-transition-all tw-duration-500 group-hover:tw-scale-125"></div>
                </div>

                {/* Content */}
                <h3 className="tw-text-white tw-font-black tw-text-xl tw-mb-3 tw-tracking-tight">
                  Export Backup
                </h3>
                <p className="tw-text-[#9ca3af] tw-text-sm tw-leading-relaxed tw-mb-5">
                  Download a complete snapshot of your database with all data
                  encrypted and compressed
                </p>

                {/* Action indicator */}
                <div className="tw-flex tw-items-center tw-gap-2 tw-text-[#a855f7] tw-font-semibold tw-text-sm group-hover:tw-gap-3 tw-transition-all tw-duration-300">
                  <span>Download Now</span>
                  <div className="tw-w-6 tw-h-6 tw-rounded-full tw-bg-[#a855f7]/10 tw-flex tw-items-center tw-justify-center group-hover:tw-bg-[#a855f7]/20 tw-transition-all tw-duration-300">
                    <Download size={14} />
                  </div>
                </div>
              </div>
            </div>

            {/* Import Backup Card */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="tw-group tw-relative tw-bg-gradient-to-br tw-from-[#1a1a1a] tw-to-[#0a0a0a] tw-rounded-2xl tw-p-6 tw-transition-all tw-duration-500 tw-cursor-pointer tw-border tw-border-[#2a2a2a] hover:tw-border-[#ec4899] tw-overflow-hidden"
            >
              {/* Animated gradient overlay */}
              <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-br tw-from-[#814ef8]/0 tw-to-[#a855f7]/0 group-hover:tw-from-[#814ef8]/10 group-hover:tw-to-[#a855f7]/10 tw-transition-all tw-duration-500"></div>

              {/* Decorative circles */}
              <div className="tw-absolute -tw-top-10 -tw-right-10 tw-w-28 tw-h-28 tw-bg-[#ec4899]/5 tw-rounded-full tw-blur-2xl group-hover:tw-bg-[#ec4899]/10 tw-transition-all tw-duration-500"></div>
              <div className="tw-absolute -tw-bottom-6 -tw-left-6 tw-w-20 tw-h-20 tw-bg-[#a855f7]/5 tw-rounded-full tw-blur-2xl group-hover:tw-bg-[#a855f7]/10 tw-transition-all tw-duration-500"></div>

              <div className="tw-relative tw-z-10">
                {/* Icon Container */}
                <div className="tw-relative tw-mb-5">
                  <div className="tw-w-16 tw-h-16 tw-bg-gradient-to-br tw-from-[#814ef8] tw-to-[#a855f7] tw-rounded-xl tw-flex tw-items-center tw-justify-center tw-shadow-2xl tw-shadow-[#ec4899]/30 tw-transition-all tw-duration-500 group-hover:tw-scale-110 group-hover:tw--rotate-6 group-hover:tw-shadow-[#ec4899]/50">
                    <Upload
                      className="tw-text-white"
                      size={28}
                      strokeWidth={2.5}
                    />
                  </div>
                  {/* Small accent dot */}
                  <div className="tw-absolute -tw-top-1 -tw-right-1 tw-w-3.5 tw-h-3.5 tw-bg-[#f59e0b] tw-rounded-full tw-border-2 tw-border-[#1a1a1a] tw-transition-all tw-duration-500 group-hover:tw-scale-125"></div>
                </div>

                {/* Content */}
                <h3 className="tw-text-white tw-font-black tw-text-xl tw-mb-3 tw-tracking-tight">
                  Import Backup
                </h3>
                <p className="tw-text-[#9ca3af] tw-text-sm tw-leading-relaxed tw-mb-5">
                  Restore your database from a previous backup file and recover
                  all your data instantly
                </p>

                {/* Action indicator */}
                <div className="tw-flex tw-items-center tw-gap-2 tw-text-[#ec4899] tw-font-semibold tw-text-sm group-hover:tw-gap-3 tw-transition-all tw-duration-300">
                  <span>Upload File</span>
                  <div className="tw-w-6 tw-h-6 tw-rounded-full tw-bg-[#ec4899]/10 tw-flex tw-items-center tw-justify-center group-hover:tw-bg-[#ec4899]/20 tw-transition-all tw-duration-300">
                    <Upload size={14} />
                  </div>
                </div>
              </div>
            </div>

            {/* Hidden file input for import */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="tw-hidden"
            />
          </div>
        </div>

        {/* Logout Button */}
        <button
          className="tw-w-full tw-h-14 tw-bg-gradient-to-r tw-from-[#ef4444] tw-to-[#dc2626] hover:tw-from-[#dc2626] hover:tw-to-[#b91c1c] tw-text-white tw-rounded-2xl tw-font-black tw-py-5 tw-text-lg tw-flex tw-items-center tw-justify-center tw-gap-3 tw-transition-all tw-duration-300 hover:tw-shadow-xl hover:tw-shadow-[#ef4444]/30 hover:tw-scale-[1.02] tw-border-2 tw-border-transparent hover:tw-border-[#ef4444]/50"
          onClick={() => handleLogOut()}
        >
          <LogOut size={24} />
          Log Out
        </button>
      </div>
    </div>
  );
};

export default SettingsContent;
