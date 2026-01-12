import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Users,
  UserCheck,
  Calendar,
  TrendingUp,
  ArrowRight,
  Settings,
  ChevronRight,
  Clock,
  Award,
  Zap,
  ShieldCheck,
  LucideLayoutDashboard,
  IndianRupeeIcon,
  TrendingDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import logo from "../assets/evenuefywhitelogowithoutbackgroound.png";
import EachPageHeader from "./EachPageHeader";
import { toast } from "react-toastify";
import axios from "axios";
import LoadingScreen from "./LoadingScreen";

const DashboardContent = ({
  profileData,
  fetchData,
  setActiveTab,
  setIsEditingProfile,
}) => {
  const isPostBack = useRef(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [topEvents, setTopEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [totalUsers, setTotalUsers] = useState(0);
  const [usersChange, setUsersChange] = useState(0);
  const [usersChangeNum, setUsersChangeNum] = useState(0);

  const [totalOrganizers, setTotalOrganizers] = useState(0);
  const [organizersChange, setOrganizersChange] = useState(0);
  const [organizersChangeNum, setOrganizersChangeNum] = useState(0);

  const [totalEvents, setTotalEvents] = useState(0);
  const [eventsChange, setEventsChange] = useState(0);
  const [eventsChangeNum, setEventsChangeNum] = useState(0);

  const [totalRevenue, setTotalRevenue] = useState(0);
  const [revenueChange, setRevenueChange] = useState(0);
  const [revenueChangeNum, setRevenueChangeNum] = useState(0);

  const [categoryData, setCategoryData] = useState([
    { name: "Music", count: 0, color: "#a855f7" },
    { name: "Sports", count: 0, color: "#ec4899" },
    { name: "Technology", count: 0, color: "#f97316" },
    { name: "Art", count: 0, color: "#22c55e" },
    { name: "Education", count: 0, color: "#3b82f6" },
    { name: "Health", count: 0, color: "#ef4444" },
    { name: "Business", count: 0, color: "#14b8a6" },
    { name: "Travel", count: 0, color: "#8b5cf6" },
    { name: "Food", count: 0, color: "#facc15" },
    { name: "Networking", count: 0, color: "#f472b6" },
  ]);

  useEffect(() => {
    if (!isPostBack.current) {
      apiHandler();
      isPostBack.current = true;
    }
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const apiHandler = async () => {
    setLoading(true);
    await fetchData();
    const data = await fetchAnalyticsData();
    await processData(data);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  const fetchAnalyticsData = async () => {
    try {
      let data = {};

      // --- Users ---
      const userRes = await axios.get(
        "http://localhost:5000/user/fetchAnalytics",
        {
          withCredentials: true,
        }
      );

      setTotalUsers(userRes?.data?.totalData?.[0]?.users || 0);
      data.totalUsers = userRes?.data?.totalData?.[0]?.users || 0;

      const orgData = userRes?.data?.usersData?.find(
        (u) => u.isOrganizer === true
      );
      setTotalOrganizers(orgData?.count || 0);
      data.totalOrganizers = orgData?.count || 0;

      // --- Events ---
      const eventRes = await axios.get(
        "http://localhost:5000/event/fetchAnalytics",
        {
          withCredentials: true,
        }
      );

      setTotalEvents(eventRes?.data?.totalData?.[0]?.events || 0);
      data.totalEvents = eventRes?.data?.totalData?.[0]?.events || 0;

      const updatedCategories = (categoryData || []).map((cat) => {
        const matched = eventRes?.data?.categoryData?.find(
          (el) => el.category === cat.name
        );
        return matched ? { ...cat, count: matched.events } : cat;
      });
      setCategoryData(updatedCategories);

      // --- Bookings ---
      const res = await axios.get("http://localhost:5000/booking/fetchAll", {
        withCredentials: true,
      });
      processedEvents(res?.data || []);

      const bookingRes = await axios.get(
        "http://localhost:5000/booking/fetchAnalytics",
        {
          withCredentials: true,
        }
      );

      setTotalRevenue(bookingRes?.data?.bookingData?.[0]?.total_rev || 0);
      data.totalRevenue = bookingRes?.data?.bookingData?.[0]?.total_rev || 0;

      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error.response?.data?.error || error.message);
    }
  };

  const processData = (data) => {
    const prevUsers = parseFloat(localStorage.getItem("totalUsers")) || 0;
    const prevOrganizers =
      parseFloat(localStorage.getItem("totalOrganizers")) || 0;
    const prevEvents = parseFloat(localStorage.getItem("totalEvents")) || 0;
    const prevRevenue = parseFloat(localStorage.getItem("totalRevenue")) || 0;

    //Users Change Calculation
    if (data.totalUsers - prevUsers === 0) {
      setUsersChangeNum(localStorage.getItem("lastuserchangenum") || 0);
      setUsersChange(localStorage.getItem("lastuserchange") || 0);
    } else {
      const changeNum = data.totalUsers - prevUsers;
      const changePercent =
        prevUsers === 0 ? 100 : ((changeNum / prevUsers) * 100).toFixed(2);

      setUsersChangeNum(changeNum);
      setUsersChange(changePercent);

      localStorage.setItem("lastuserchangenum", changeNum);
      localStorage.setItem("lastuserchange", changePercent);
    }

    //Organizer Change Calculation
    if (data.totalOrganizers - prevOrganizers === 0) {
      setOrganizersChangeNum(
        localStorage.getItem("lastorganizerchangenum") || 0
      );
      setOrganizersChange(localStorage.getItem("lastorganizerchange") || 0);
    } else {
      const changeNum = data.totalOrganizers - prevOrganizers;
      const changePercent =
        prevOrganizers === 0
          ? 100
          : ((changeNum / prevOrganizers) * 100).toFixed(2);

      setOrganizersChangeNum(changeNum);
      setOrganizersChange(changePercent);

      localStorage.setItem("lastorganizerchangenum", changeNum);
      localStorage.setItem("lastorganizerchange", changePercent);
    }

    //Events Change Calculation
    if (data.totalEvents - prevEvents === 0) {
      setEventsChangeNum(localStorage.getItem("lasteventchangenum") || 0);
      setEventsChange(localStorage.getItem("lasteventchange") || 0);
    } else {
      const changeNum = data.totalEvents - prevEvents;
      const changePercent =
        prevEvents === 0 ? 100 : ((changeNum / prevEvents) * 100).toFixed(2);

      setEventsChangeNum(changeNum);
      setEventsChange(changePercent);

      localStorage.setItem("lasteventchangenum", changeNum);
      localStorage.setItem("lasteventchange", changePercent);
    }

    //Revenue Change Calculation
    if (data.totalRevenue - prevRevenue === 0) {
      setRevenueChangeNum(localStorage.getItem("lastrevenuechangenum") || 0);
      setRevenueChange(localStorage.getItem("lastrevenuechange") || 0);
    } else {
      const changeNum = data.totalRevenue - prevRevenue;
      const changePercent =
        prevRevenue === 0 ? 100 : ((changeNum / prevRevenue) * 100).toFixed(2);

      setRevenueChangeNum(changeNum);
      setRevenueChange(changePercent);

      localStorage.setItem("lastrevenuechangenum", changeNum);
      localStorage.setItem("lastrevenuechange", changePercent);
    }

    localStorage.setItem("totalUsers", data.totalUsers);
    localStorage.setItem("totalOrganizers", data.totalOrganizers);
    localStorage.setItem("totalEvents", data.totalEvents);
    localStorage.setItem("totalRevenue", data.totalRevenue);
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

    setTopEvents(processedEvents);
    console.log("Processed Events:", processedEvents);
  };

  // const topEvents = [
  //   {
  //     name: "Summer Music Festival",
  //     sales: 1245,
  //     revenue: 124500,
  //     trend: "up",
  //     change: 23.5,
  //   },
  //   {
  //     name: "Tech Summit 2025",
  //     sales: 987,
  //     revenue: 98700,
  //     trend: "up",
  //     change: 18.2,
  //   },
  //   {
  //     name: "Food Carnival",
  //     sales: 856,
  //     revenue: 42800,
  //     trend: "up",
  //     change: 12.8,
  //   },
  //   {
  //     name: "Sports Championship",
  //     sales: 743,
  //     revenue: 74300,
  //     trend: "down",
  //     change: -5.3,
  //   },
  // ];

  const systemHealth = [
    {
      label: "Server Status",
      status: "operational",
      value: "99.9%",
      color: "#22c55e",
    },
    {
      label: "Database",
      status: "operational",
      value: "100%",
      color: "#22c55e",
    },
    {
      label: "Payment Gateway",
      status: "operational",
      value: "98.5%",
      color: "#22c55e",
    },
    {
      label: "API Response",
      status: "warning",
      value: "85ms",
      color: "#facc15",
    },
  ];

  // const quickStats = [
  //   { label: "Pending Approvals", value: 12, icon: Clock, color: "#facc15" },
  //   { label: "Active Sessions", value: 1847, icon: Activity, color: "#a855f7" },
  //   { label: "Today's Revenue", value: "$12.4K", icon: Zap, color: "#22c55e" },
  // ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "settings") setIsEditingProfile(true);
    localStorage.setItem("adminActiveTab", tabId);
  };
  const getRandomEvents = (events, count = 4) => {
    // Clone the array (to avoid modifying the original)
    const shuffled = [...events].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, events.length)); // Avoid exceeding array size
  };

  const formatCurrency = (amount) => `₹${amount.toLocaleString("en-IN")}`;

  const StatCard = ({
    icon: Icon,
    title,
    value,
    change,
    changeNum,
    color,
    tabId,
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="tw-relative tw-group tw-cursor-pointer"
      onClick={() => handleTabChange(tabId)}
    >
      <div className="tw-absolute tw-inset-0 tw-bg-gradient-to-r tw-from-purple-500/10 tw-to-transparent tw-rounded-2xl tw-blur-xl tw-opacity-0 group-hover:tw-opacity-100 tw-transition-opacity tw-duration-500" />
      <div className="tw-relative tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-border tw-border-[#2a2a2a] group-hover:tw-border-[#a855f7] tw-transition-all tw-duration-300">
        <div className="tw-flex tw-items-start tw-justify-between tw-mb-4">
          <div
            className={`tw-w-14 tw-h-14 tw-rounded-xl tw-bg-gradient-to-br ${color} tw-flex tw-items-center tw-justify-center`}
          >
            <Icon className="tw-w-7 tw-h-7 tw-text-white" />
          </div>
          <div
            className={`tw-flex tw-items-center tw-gap-1.5 tw-px-2.5 tw-py-1 ${
              parseFloat(change) >= 0
                ? "tw-bg-[#22c55e]/10"
                : "tw-bg-[#ef4444]/10"
            } tw-rounded-lg tw-border ${
              parseFloat(change) >= 0
                ? "tw-border-[#22c55e]/20"
                : "tw-border-[#ef4444]/20"
            } `}
          >
            {parseFloat(change) >= 0 ? (
              <TrendingUp className="tw-w-3.5 tw-h-3.5 tw-text-[#22c55e]" />
            ) : (
              <TrendingDown className="tw-w-3.5 tw-h-3.5 tw-text-[#ef4444]" />
            )}
            <span
              className={`tw-text-xs tw-font-bold ${
                parseFloat(change) >= 0
                  ? "tw-text-[#22c55e]"
                  : "tw-text-[#ef4444]"
              }`}
              style={{ fontFamily: "DM Sans Bold" }}
            >
              {parseFloat(change) >= 0 ? `+${change}%` : `${change}%`}
            </span>
          </div>
        </div>
        <div className="tw-text-sm tw-text-[#9ca3af] tw-mb-2">{title}</div>
        <div
          className="tw-text-4xl tw-font-bold tw-mb-1 tw-text-white"
          style={{ fontFamily: "DM Sans ExtraBold" }}
        >
          {value}
        </div>
        <div className="tw-flex tw-items-center tw-justify-between">
          <div className="tw-text-xs tw-text-[#6b7280]">
            {parseFloat(changeNum) >= 0 ? `+${changeNum}` : `${changeNum}`}{" "}
            after last login
          </div>
          <ArrowRight className="tw-w-4 tw-h-4 tw-text-[#6b7280] group-hover:tw-text-[#a855f7] group-hover:tw-translate-x-1 tw-transition-all" />
        </div>
      </div>
    </motion.div>
  );
  if (loading) {
    return <LoadingScreen msg={"Loading Dashboard Data"} />;
  }

  return (
    <div
      className="tw-min-h-screen tw-bg-[#0f0f0f] tw-text-white tw-p-6 md:tw-p-8"
      style={{ fontFamily: "DM Sans Normal" }}
    >
      <div className="tw-max-w-[1920px] tw-mx-auto">
        {/* Header with Admin Profile */}
        <EachPageHeader
          mainIcon={LucideLayoutDashboard} // Clean, professional icon representing the dashboard
          badgeIcon={TrendingUp} // Highlights growth or performance
          title="Dashboard" // Main title
          titleIcon={Zap} // Adds energy/progress feel
          description="Quickly view platform metrics, user activity, and system performance."
        />
        {/* Quick Stats Mini Cards */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 md:tw-grid-cols-3 tw-gap-4 tw-mb-8"
        >
          {quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="tw-flex tw-items-center tw-gap-4 tw-p-4 tw-bg-[#1a1a1a] tw-rounded-xl tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7]/50 tw-transition-all"
            >
              <div
                className="tw-w-12 tw-h-12 tw-rounded-lg tw-flex tw-items-center tw-justify-center"
                style={{ backgroundColor: `${stat.color}15` }}
              >
                <stat.icon
                  className="tw-w-6 tw-h-6"
                  style={{ color: stat.color }}
                />
              </div>
              <div>
                <div
                  className="tw-text-2xl tw-font-bold tw-text-white"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {stat.value}
                </div>
                <div className="tw-text-xs tw-text-[#9ca3af]">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div> */}

        {/* Main Stats Grid */}
        <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-6 tw-mb-8">
          <StatCard
            icon={Users}
            title="Total Users"
            value={totalUsers.toLocaleString()}
            change={usersChange}
            changeNum={usersChangeNum}
            color="tw-bg-[#a855f7]"
            tabId="users"
          />
          <StatCard
            icon={UserCheck}
            title="Total Organizers"
            value={totalOrganizers.toLocaleString()}
            change={organizersChange}
            changeNum={organizersChangeNum}
            color="tw-bg-[#ec4899]"
            tabId="users"
          />
          <StatCard
            icon={Calendar}
            title="Total Events"
            value={totalEvents}
            change={eventsChange}
            changeNum={eventsChangeNum}
            color="tw-bg-[#f97316]"
            tabId="events"
          />
          <StatCard
            icon={IndianRupeeIcon}
            title="Total Revenue"
            value={`${formatCurrency((totalRevenue / 1000).toFixed(2))}K`}
            change={revenueChange}
            changeNum={`${formatCurrency(
              (revenueChangeNum / 1000).toFixed(2)
            )}K`}
            color="tw-bg-[#22c55e]"
            tabId="reports"
          />
        </div>

        {/* Main Content Grid */}
        <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-3 tw-gap-6 tw-mb-8">
          {/* Events by Category */}
          <div className="lg:tw-col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-border tw-border-[#2a2a2a]"
            >
              <div className="tw-flex tw-items-center tw-justify-between tw-mb-6">
                <div>
                  <h3
                    className="tw-text-xl tw-font-bold tw-mb-1 tw-text-white"
                    style={{ fontFamily: "DM Sans Bold" }}
                  >
                    Events by Category
                  </h3>
                  <p className="tw-text-sm tw-text-[#9ca3af]">
                    Quick overview of event distribution
                  </p>
                </div>
                <button
                  onClick={() => handleTabChange("reports")}
                  className="tw-flex tw-items-center tw-gap-2 tw-px-4 tw-py-2 tw-bg-[#111] hover:tw-bg-[#a855f7]/10 tw-rounded-xl tw-text-sm tw-font-semibold tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7]/50 tw-transition-all tw-text-[#d1d5db] hover:tw-text-[#a855f7]"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  View All Analytics
                  <ChevronRight className="tw-w-4 tw-h-4" />
                </button>
              </div>

              <ResponsiveContainer width="100%" height={453.5}>
                <BarChart data={categoryData}>
                  <XAxis
                    dataKey="name"
                    stroke="#6b7280"
                    style={{ fontSize: "12px", fontFamily: "DM Sans Normal" }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#6b7280"
                    style={{ fontSize: "12px", fontFamily: "DM Sans Normal" }}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      borderRadius: "12px",
                      fontSize: "13px",
                      fontFamily: "DM Sans Normal",
                    }}
                    formatter={(value) => [`${value} events`, "Count"]}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Right Column: Admin Profile & System Health */}
          <div className="tw-space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-border tw-border-[#2a2a2a]"
            >
              <h3
                className="tw-text-xl tw-font-bold tw-text-white tw-mb-6"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                Admin Profile
              </h3>

              <div className="tw-flex tw-flex-col tw-items-center tw-mb-3">
                <div
                  className="tw-w-32 tw-h-32 tw-rounded-2xl tw-bg-gradient-to-br tw-from-[#3f0e65] tw-via-[#7433b0] tw-to-[#6c66d6] tw-flex tw-items-center tw-justify-center tw-text-3xl tw-font-bold tw-border-2 tw-border-[#a855f7]"
                  // className="tw-w-32 tw-h-32 tw-rounded-2xl tw-bg-gradient-to-br tw-from-[#2e2e2e] tw-via-[#1f2937] tw-to-[#0f172a] tw-flex tw-items-center tw-justify-center tw-text-3xl tw-font-bold tw-mb-4 tw-border-2 tw-border-[#a855f7]"
                  // className="tw-w-32 tw-h-32 tw-rounded-2xl tw-bg-gradient-to-br tw-from-[#2a0d45] tw-via-[#4b0082] tw-to-[#0a0a0a] tw-flex tw-items-center tw-justify-center tw-text-3xl tw-font-bold tw-mb-4 tw-border-2 tw-border-[#a855f7]"
                  // className="tw-w-32 tw-h-32 tw-rounded-2xl tw-bg-gradient-to-br tw-from-[#ff00ff] tw-via-[#a855f7] tw-to-[#111827] tw-flex tw-items-center tw-justify-center tw-text-3xl tw-font-bold tw-mb-4 tw-border-2 tw-border-[#a855f7]"
                  // className="tw-w-32 tw-h-32 tw-rounded-2xl tw-bg-gradient-to-br tw-from-[#2e2e2e] tw-to-[#121212] tw-flex tw-items-center tw-justify-center tw-text-3xl tw-font-bold tw-mb-4 tw-border-2 tw-border-[#a855f7]"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  <img
                    src={logo}
                    height={"75px"}
                    className="logo-image"
                    style={{
                      filter: "brightness(0) invert(1)",
                      transition: "all 0.3s ease",
                    }}
                  />
                </div>
                <h4
                  className="tw-text-lg tw-font-bold tw-text-white tw-mb-1"
                  style={{ fontFamily: "DM Sans Bold" }}
                >
                  {profileData.name}
                </h4>
                <p className="tw-text-sm tw-text-[#9ca3af] tw-mb-1">
                  {profileData.role}
                </p>
                <p className="tw-text-xs tw-text-[#6b7280]">
                  {profileData.email}
                </p>
              </div>

              <div className="tw-space-y-3 tw-mb-6">
                <div className="tw-flex tw-items-center tw-justify-between tw-p-3 tw-bg-[#111] tw-rounded-xl tw-border tw-border-[#2a2a2a]">
                  <div className="tw-flex tw-items-center tw-gap-2">
                    <Calendar className="tw-w-4 tw-h-4 tw-text-[#c084fc]" />
                    <span className="tw-text-sm tw-text-[#9ca3af]">Joined</span>
                  </div>
                  <span
                    className="tw-text-sm tw-font-semibold tw-text-white"
                    style={{ fontFamily: "DM Sans SemiBold" }}
                  >
                    {profileData.joinedDate}
                  </span>
                </div>

                <div className="tw-flex tw-items-center tw-justify-between tw-p-3 tw-bg-[#111] tw-rounded-xl tw-border tw-border-[#2a2a2a]">
                  <div className="tw-flex tw-items-center tw-gap-2">
                    <Award className="tw-w-4 tw-h-4 tw-text-[#f472b6]" />
                    <span className="tw-text-sm tw-text-[#9ca3af]">
                      Total Actions
                    </span>
                  </div>
                  <span
                    className="tw-text-sm tw-font-semibold tw-text-white"
                    style={{ fontFamily: "DM Sans SemiBold" }}
                  >
                    {profileData.totalActions}
                  </span>
                </div>

                <div className="tw-flex tw-items-center tw-justify-between tw-p-3 tw-bg-[#111] tw-rounded-xl tw-border tw-border-[#2a2a2a]">
                  <div className="tw-flex tw-items-center tw-gap-2">
                    <Clock className="tw-w-4 tw-h-4 tw-text-[#facc15]" />
                    <span className="tw-text-sm tw-text-[#9ca3af]">
                      Active Hours
                    </span>
                  </div>
                  <span
                    className="tw-text-sm tw-font-semibold tw-text-white"
                    style={{ fontFamily: "DM Sans SemiBold" }}
                  >
                    {profileData.activeHours}
                  </span>
                </div>
              </div>

              <button
                className="tw-w-full tw-px-4 tw-py-3 tw-bg-gradient-to-r tw-from-[#f97316] tw-to-[#ec4899] hover:tw-from-[#ea580c] hover:tw-to-[#db2777] tw-rounded-xl tw-text-sm tw-font-semibold tw-transition-all tw-text-white tw-flex tw-items-center tw-justify-center tw-gap-2"
                style={{ fontFamily: "DM Sans SemiBold" }}
                onClick={() => handleTabChange("settings")}
              >
                <Settings className="tw-w-4 tw-h-4" />
                Edit Profile
              </button>
            </motion.div>
          </div>
        </div>

        {/* Top Performing Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-border tw-border-[#2a2a2a]"
        >
          <div className="tw-flex tw-items-center tw-justify-between tw-mb-6">
            <div>
              <h3
                className="tw-text-xl tw-font-bold tw-text-white tw-mb-1"
                style={{ fontFamily: "DM Sans Bold" }}
              >
                Top Performing Events
              </h3>
              <p className="tw-text-sm tw-text-[#9ca3af]">
                Best events by ticket sales this week
              </p>
            </div>
            <button
              onClick={() => setActiveTab("events")}
              className="tw-flex tw-items-center tw-gap-2 tw-px-4 tw-py-2 tw-bg-[#111] hover:tw-bg-[#a855f7]/10 tw-rounded-xl tw-text-sm tw-font-semibold tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7]/50 tw-transition-all tw-text-[#d1d5db] hover:tw-text-[#a855f7]"
              style={{ fontFamily: "DM Sans SemiBold" }}
            >
              View All Events
              <ChevronRight className="tw-w-4 tw-h-4" />
            </button>
          </div>

          <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-4">
            {getRandomEvents(topEvents).map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="tw-bg-[#111] tw-rounded-2xl tw-p-4 tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7]/50 tw-transition-all"
              >
                <div className="tw-flex tw-items-center tw-justify-between tw-mb-3">
                  <h4
                    className="tw-text-sm tw-font-semibold tw-text-white"
                    style={{ fontFamily: "DM Sans SemiBold" }}
                  >
                    {event.title.length > 37
                      ? event.title.substring(0, 34) + "..."
                      : event.title}
                  </h4>
                  {/* {event.trend === "up" ? (
                    <TrendingUp className="tw-w-4 tw-h-4 tw-text-[#22c55e]" />
                  ) : (
                    <TrendingDown className="tw-w-4 tw-h-4 tw-text-[#ef4444]" />
                  )} */}
                </div>
                <div className="tw-flex tw-items-center tw-justify-between">
                  <div className="tw-text-xs tw-text-[#9ca3af]">Sales</div>
                  <div className="tw-text-sm tw-font-bold tw-text-white">
                    {event.ticketsSold.toLocaleString()}
                  </div>
                </div>
                <div className="tw-flex tw-items-center tw-justify-between">
                  <div className="tw-text-xs tw-text-[#9ca3af]">Revenue</div>
                  <div className="tw-text-sm tw-font-bold tw-text-white">
                    {formatCurrency(event.totalRevenue)}
                  </div>
                </div>
                <div className="tw-flex tw-items-center tw-justify-between tw-mt-2">
                  <div className="tw-text-xs tw-text-[#9ca3af]">Commission</div>
                  <div className={`tw-text-sm tw-font-bold tw-text-[#22c55e]`}>
                    {((event.totalRevenue * 5) / 100).toLocaleString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-border tw-border-[#2a2a2a] tw-mt-6"
        >
          {/* Header */}
          <div className="tw-flex tw-items-center tw-gap-2 tw-mb-6">
            <ShieldCheck className="tw-w-5 tw-h-5 tw-text-[#22c55e]" />
            <h3
              className="tw-text-xl tw-font-bold tw-text-white"
              style={{ fontFamily: "DM Sans Bold" }}
            >
              System Health
            </h3>
          </div>

          {/* Always horizontal */}
          <div className="tw-flex tw-flex-row tw-gap-3 tw-grid tw-grid-cols-4 tw-overflow-x-auto tw-scrollbar-hide">
            {systemHealth.map((item, index) => (
              <div
                key={index}
                className="tw-flex tw-items-center tw-justify-between tw-p-3 tw-bg-[#111] tw-rounded-xl tw-border tw-border-[#2a2a2a] tw-min-w-[180px] tw-shrink-0"
              >
                {/* Color bar + Label */}
                <div className="tw-flex tw-items-center tw-gap-2">
                  <div
                    className="tw-w-2 tw-h-2 tw-rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="tw-text-sm tw-text-[#d1d5db]">
                    {item.label}
                  </span>
                </div>

                {/* Value */}
                <span
                  className="tw-text-sm tw-font-semibold tw-text-white"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardContent;
