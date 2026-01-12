import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Wallet,
  CalendarRange,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  Activity,
  Target,
  Star,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import EachPageHeader from "./EachPageHeader";
import { toast } from "react-toastify";
import axios from "axios";
import LoadingScreen from "./LoadingScreen";

const ReportsContent = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    activeOrganizers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    totalCommission: 0,
  });
  const isReqSend = useRef(false);
  const [eventsYearlyData, setEventsYearlyData] = useState([]);
  const [eventsMonthlyData, setEventsMonthlyData] = useState([]);
  const [eventsViewMode, setEventsViewMode] = useState("monthly"); // "yearly" or "monthly"
  const [categoriesData, setCategoriesData] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Category colors mapping
  const categoryColors = {
    Music: "#c084fc",
    Technology: "#f472b6",
    Sports: "#facc15",
    Arts: "#4ade80",
    Business: "#60a5fa",
    Education: "#fb923c",
    Health: "#34d399",
    Entertainment: "#a78bfa",
  };

  // Event view tabs
  const eventViewTabs = [
    { id: "yearly", label: "Yearly", icon: CalendarRange },
    { id: "monthly", label: "Monthly", icon: Clock },
  ];

  const fetchData = async () => {
    try {
      setLoading(true);

      // TODO: Replace these URLs with your actual API endpoints
      // Fetch analytics data
      const analyticsRes = await axios.get(
        "http://localhost:5000/event/fetchAnalytics",
        { headers: { "Content-Type": "application/json" } }
      );
      const analyticsData = analyticsRes?.data;

      const userRes = await axios.get(
        "http://localhost:5000/user/fetchAnalytics",
        {
          withCredentials: true,
        }
      );
      const userData = userRes?.data;

      // Fetch organizer payments
      const paymentsRes = await axios.get(
        "http://localhost:5000/organizerPayment/fetchAll",
        { headers: { "Content-Type": "application/json" } }
      );
      const paymentsData = await paymentsRes?.data;

      // Fetch bookings
      const bookingsRes = await axios.get(
        "http://localhost:5000/booking/fetchAll",
        { headers: { "Content-Type": "application/json" } }
      );
      const bookingsData = await bookingsRes?.data;

      const bookingAnalyticsRes = await axios.get(
        "http://localhost:5000/booking/fetchAnalytics",
        {
          withCredentials: true,
        }
      );

      // Process analytics data
      if (analyticsData) {
        // Yearly data
        const yearlyData = analyticsData.yearlyData.map((item) => ({
          year: item.year,
          events: item.events,
        }));
        setEventsYearlyData(yearlyData);

        // Monthly data
        const monthlyData = analyticsData.monthlyData.map((item) => ({
          month: item.month,
          events: item.events,
        }));
        setEventsMonthlyData(monthlyData);

        // Category data
        const categoryData = analyticsData.categoryData.map((item) => ({
          name: item.category,
          value: item.events,
          color: categoryColors[item.category] || "#60a5fa",
        }));
        setCategoriesData(categoryData);

        // Monthly revenue data
        const monthlyRevData = bookingsData.Bookings.reduce((acc, booking) => {
          const month = new Date(booking.order_date).toLocaleString("default", {
            month: "short",
            year: "numeric",
          });
          const existingMonth = acc.find((m) => m.month === month);
          if (existingMonth) {
            existingMonth.revenue += booking.total_amount;
            existingMonth.commission += booking.total_amount * 0.05; // Assuming 5% commission
          } else {
            acc.push({
              month: month,
              revenue: booking.total_amount,
              commission: booking.total_amount * 0.05,
            });
          }
          return acc;
        }, []);
        setRevenueData(monthlyRevData);
      }

      // Process payments data
      if (paymentsData) {
        const formattedPayments = paymentsData.organizerPayment.map(
          (payment) => ({
            eventId: payment.event_id,
            eventName: "Event", // Will be populated from bookings
            organizer: "Organizer", // Will be populated from bookings
            ticketsSold: payment.ticketsSold,
            totalAmount: payment.total_amount,
            commission: payment.commission_amount,
            paidAmount: payment.paid_amount,
            date: new Date(payment.createdAt).toISOString().split("T")[0],
          })
        );
        setRecentPayments(formattedPayments);
      }

      // Process bookings data
      if (bookingsData) {
        const formattedBookings = bookingsData.Bookings.map((booking) => {
          const eventData = bookingsData.eventData.find(
            (e) => e._id === booking.event_id
          );
          return {
            user: booking.user_id.uname,
            event: eventData?.title || "Unknown Event",
            tickets: booking.quantity,
            totalPaid: booking.total_amount,
            date: new Date(booking.order_date).toISOString().split("T")[0],
            status: "confirmed",
          };
        });
        setUserBookings(formattedBookings);

        // Update payment event names
        setRecentPayments((prev) =>
          prev.map((payment) => {
            const eventData = bookingsData.eventData.find(
              (e) => e._id === payment.eventId
            );
            return {
              ...payment,
              eventName: eventData?.title || "Unknown Event",
              organizer: "Event Management Company", // You may need organizer data from another API
            };
          })
        );
      }

      // Calculate stats
      const totalRev = bookingAnalyticsRes.data.bookingData[0].total_rev || 0;
      const totalPaid = paymentsData.success
        ? paymentsData.organizerPayment.reduce(
            (acc, p) => acc + p.total_amount,
            0
          )
        : 0;
      const totalComm =
        bookingAnalyticsRes.data.bookingData[0].total_rev * 0.05 || 0;
      const totalBook = bookingsData.success ? bookingsData.Bookings.length : 0;
      const totalEvents = analyticsData.success
        ? analyticsData.yearlyData.reduce((acc, y) => acc + y.events, 0)
        : 0;

      setStats({
        totalEvents: totalEvents,
        activeOrganizers: userData.usersData[0].isOrganizer
          ? userData.usersData[0].count
          : userData.usersData[1].count,
        totalBookings: totalBook,
        totalRevenue: totalRev,
        totalPaid: totalPaid,
        totalCommission: totalComm,
      });

      setTimeout(() => {
        setLoading(false);
      }, 500);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Somthing Went Wrong!", {
        style: { fontFamily: "DM Sans ExtraBold" },
      });
      console.log(error?.response?.data?.error || error.message);
      setLoading(false);
    }
  };
  // Fetch all data
  useEffect(() => {
    if (!isReqSend.current) {
      fetchData();
      isReqSend.current = true;
    }
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  // KPI Card Component
  const KPICard = ({ icon: Icon, title, value, subtitle, color }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -5 }}
      className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a] hover:tw-border-[#a855f7] tw-transition-all tw-duration-300"
    >
      <div className="tw-flex tw-items-start tw-justify-between">
        <div className="tw-flex-1">
          <p className="tw-text-[#9ca3af] tw-text-sm tw-mb-2">{title}</p>
          <h3
            className="tw-text-white tw-text-3xl tw-font-bold tw-mb-1"
            style={{ fontFamily: "DM Sans Bold" }}
          >
            {value}
          </h3>
          <p className="tw-text-[#d1d5db] tw-text-xs">{subtitle}</p>
        </div>
        <div className={`tw-p-3 tw-rounded-xl tw-bg-gradient-to-br ${color}`}>
          <Icon className="tw-w-6 tw-h-6 tw-text-white" />
        </div>
      </div>
    </motion.div>
  );

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="tw-bg-[#1a1a1a] tw-border tw-border-[#a855f7] tw-rounded-lg tw-p-3 tw-shadow-xl">
          <p className="tw-text-white tw-font-semibold tw-mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="tw-text-[#d1d5db] tw-text-sm">
              {entry.name}:{" "}
              <span className="tw-text-white tw-font-semibold">
                ₹{entry.value.toLocaleString()}
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return <LoadingScreen msg={"Loading Analytics"} />;
  }

  // Get current events data based on view mode
  const currentEventsData =
    eventsViewMode === "yearly" ? eventsYearlyData : eventsMonthlyData;
  const currentDataKey = eventsViewMode === "yearly" ? "year" : "month";

  return (
    <div
      className="tw-min-h-screen tw-bg-[#0f0f0f] tw-p-4 md:tw-p-8"
      style={{ fontFamily: "DM Sans Normal" }}
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="tw-max-w-7xl tw-mx-auto"
      >
        {/* Header */}
        <EachPageHeader
          mainIcon={BarChart3}
          badgeIcon={Star}
          title="Analytics Dashboard"
          titleIcon={TrendingUp}
          description="Real-time insights into your event platform"
        />

        {/* KPI Cards */}
        <motion.div
          key="kpi-cards"
          variants={containerVariants}
          className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-6 tw-mb-8"
        >
          <KPICard
            icon={CalendarRange}
            title="Total Events"
            value={stats.totalEvents}
            subtitle="All time events"
            color="tw-from-[#a855f7] tw-to-[#c084fc]"
          />
          <KPICard
            icon={Users}
            title="Total Organizers"
            value={stats.activeOrganizers}
            subtitle="Registered organizers"
            color="tw-from-[#ec4899] tw-to-[#f472b6]"
          />
          <KPICard
            icon={TrendingUp}
            title="Total Revenue"
            value={`₹${(stats.totalRevenue / 1000).toFixed(2)}K`}
            subtitle={`Commission: ₹${stats.totalCommission}`}
            color="tw-from-[#facc15] tw-to-[#fbbf24]" // bright gold gradient
          />

          <KPICard
            icon={Wallet}
            title="Total Paid to Organizers"
            value={`₹${(stats.totalPaid / 1000).toFixed(2)}K`}
            subtitle={`Pending Amount: ₹${
              stats.totalRevenue - stats.totalCommission - stats.totalPaid
            }`}
            color="tw-from-[#10b981] tw-to-[#059669]" // green gradient
          />
        </motion.div>

        {/* Charts Row 1 */}
        <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-6 tw-mb-8">
          {/* Bar Chart - Events by Year/Month */}
          <motion.div
            variants={itemVariants}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a]"
          >
            <div className="tw-flex tw-items-center tw-justify-between tw-mb-6 tw-flex-wrap tw-gap-4">
              <div className="tw-flex tw-items-center tw-gap-2">
                <Activity className="tw-w-5 tw-h-5 tw-text-[#a855f7]" />
                <h2
                  className="tw-text-white tw-text-xl tw-font-semibold"
                  style={{ fontFamily: "DM Sans SemiBold" }}
                >
                  Events Registered
                </h2>
              </div>

              {/* Tab buttons for Monthly/Yearly toggle */}
              <div className="tw-flex tw-items-center tw-gap-2">
                {eventViewTabs.map((tab) => {
                  const IconComponent = tab.icon;
                  const isActive = eventsViewMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setEventsViewMode(tab.id)}
                      className={`tw-flex tw-items-center tw-gap-2 tw-py-2 tw-px-4 tw-rounded-lg tw-text-sm tw-font-medium tw-relative tw-border-none tw-outline-none
                            ${
                              isActive
                                ? "tw-text-purple-400 tw-bg-[#2a2a2a]"
                                : "tw-text-gray-400 tw-bg-[#222222] hover:tw-text-gray-200 hover:tw-bg-[#2a2a2a]"
                            }
                            tw-transition-colors tw-duration-300`}
                    >
                      <IconComponent className="tw-w-4 tw-h-4" />
                      {tab.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeEventTab"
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
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={currentEventsData} key={eventsViewMode}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey={currentDataKey} stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #a855f7",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="events" fill="#c084fc" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart - Categories */}
          <motion.div
            variants={itemVariants}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a]"
          >
            <div className="tw-flex tw-items-center tw-gap-2 tw-mb-6">
              <Target className="tw-w-5 tw-h-5 tw-text-[#ec4899]" />
              <h2
                className="tw-text-white tw-text-xl tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                Event Categories Distribution
              </h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoriesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoriesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Revenue Chart */}
        <motion.div
          variants={itemVariants}
          className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a] tw-mb-8"
        >
          <div className="tw-flex tw-items-center tw-gap-2 tw-mb-6">
            <TrendingUp className="tw-w-5 tw-h-5 tw-text-[#22c55e]" />
            <h2
              className="tw-text-white tw-text-xl tw-font-semibold"
              style={{ fontFamily: "DM Sans SemiBold" }}
            >
              Revenue & Commission Overview
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="colorCommission"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#a855f7"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
              <Area
                type="monotone"
                dataKey="commission"
                stroke="#ec4899"
                fillOpacity={1}
                fill="url(#colorCommission)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Tables Row */}
        <div className="tw-grid tw-grid-cols-1 tw-gap-6">
          {/* Recent Payments Table */}
          <motion.div
            variants={itemVariants}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a]"
          >
            <div className="tw-flex tw-items-center tw-gap-2 tw-mb-6">
              <Wallet className="tw-w-5 tw-h-5 tw-text-[#facc15]" />
              <h2
                className="tw-text-white tw-text-xl tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                Recent Payments to Organizers
              </h2>
            </div>
            <div className="tw-overflow-x-auto">
              <table className="tw-w-full">
                <thead>
                  <tr className="tw-border-b tw-border-[#2a2a2a]">
                    <th className="tw-text-left tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Event Name
                    </th>
                    <th className="tw-text-left tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Organizer
                    </th>
                    <th className="tw-text-center tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Tickets
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Total Amount
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Commission
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Paid Amount
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentPayments
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 10)
                    .map((payment, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="tw-border-b tw-border-[#2a2a2a] hover:tw-bg-[#2a2a2a] tw-transition-colors"
                      >
                        <td className="tw-p-3 tw-text-white tw-text-sm">
                          {payment.eventName}
                        </td>
                        <td className="tw-p-3 tw-text-[#d1d5db] tw-text-sm">
                          {payment.organizer}
                        </td>
                        <td className="tw-p-3 tw-text-center tw-text-white tw-text-sm">
                          {payment.ticketsSold}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-white tw-text-sm tw-font-semibold">
                          ₹{payment.totalAmount.toLocaleString()}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-[#ec4899] tw-text-sm tw-font-semibold">
                          ₹{payment.commission}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-[#22c55e] tw-text-sm tw-font-semibold">
                          ₹{payment.paidAmount.toLocaleString()}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-[#9ca3af] tw-text-sm">
                          {payment.date}
                        </td>
                      </motion.tr>
                    ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* User Bookings Table */}
          <motion.div
            variants={itemVariants}
            className="tw-bg-[#1a1a1a] tw-rounded-2xl tw-p-6 tw-shadow-lg tw-border tw-border-[#2a2a2a]"
          >
            <div className="tw-flex tw-items-center tw-gap-2 tw-mb-6">
              <Users className="tw-w-5 tw-h-5 tw-text-[#60a5fa]" />
              <h2
                className="tw-text-white tw-text-xl tw-font-semibold"
                style={{ fontFamily: "DM Sans SemiBold" }}
              >
                User Booking Details
              </h2>
            </div>
            <div className="tw-overflow-x-auto">
              <table className="tw-w-full">
                <thead>
                  <tr className="tw-border-b tw-border-[#2a2a2a]">
                    <th className="tw-text-left tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      User Name
                    </th>
                    <th className="tw-text-left tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Event Title
                    </th>
                    <th className="tw-text-center tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Tickets
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Total Paid
                    </th>
                    <th className="tw-text-right tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Date
                    </th>
                    <th className="tw-text-center tw-text-[#9ca3af] tw-font-semibold tw-p-3 tw-text-sm">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {userBookings
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 10)
                    .map((booking, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="tw-border-b tw-border-[#2a2a2a] hover:tw-bg-[#2a2a2a] tw-transition-colors"
                      >
                        <td className="tw-p-3 tw-text-white tw-text-sm">
                          {booking.user}
                        </td>
                        <td className="tw-p-3 tw-text-[#d1d5db] tw-text-sm">
                          {booking.event}
                        </td>
                        <td className="tw-p-3 tw-text-center tw-text-white tw-text-sm">
                          {booking.tickets}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-white tw-text-sm tw-font-semibold">
                          ₹{booking.totalPaid.toLocaleString()}
                        </td>
                        <td className="tw-p-3 tw-text-right tw-text-[#9ca3af] tw-text-sm">
                          {booking.date}
                        </td>
                        <td className="tw-p-3 tw-text-center">
                          <span
                            className={`tw-inline-flex tw-items-center tw-gap-1 tw-px-3 tw-py-1 tw-rounded-full tw-text-xs tw-font-semibold ${
                              booking.status === "confirmed"
                                ? "tw-bg-[#22c55e]/20 tw-text-[#22c55e]"
                                : "tw-bg-[#facc15]/20 tw-text-[#facc15]"
                            }`}
                          >
                            {booking.status === "confirmed" ? (
                              <CheckCircle className="tw-w-3 tw-h-3" />
                            ) : (
                              <Clock className="tw-w-3 tw-h-3" />
                            )}
                            {booking.status}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReportsContent;
