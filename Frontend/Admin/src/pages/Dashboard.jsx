import React, { useEffect, useState } from 'react';
import { IndianRupee, Calendar, UserCheck, Activity } from 'lucide-react';
import axios from 'axios';
import api from '../api'; // Assuming you have an api.js file for axios instance

const Dashboard = () => {
  const [stats, setStats] = useState({
    donations: 0,
    events: 0,
    admins: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const fetchStatsAndActivities = async () => {
    try {
      // 1️⃣ Fetch successful donations
      const donationsRes = await api.get("/donate/successful");
      const donations = donationsRes.data.success ? donationsRes.data.data : [];

      const totalAmount = donations.reduce((acc, d) => acc + (d.amount || 0), 0);
      setRecentActivities(donations);

      // 2️⃣ Fetch events (FIXED)
      const eventsRes = await api.get("/event/");
      const events = eventsRes.data.success ? eventsRes.data.data : [];

      // 3️⃣ Fetch admins (FIXED)
      const adminRes = await api.get("/admin/");
      const admins = adminRes.data.success ? adminRes.data.data : [];

      setStats({
        donations: totalAmount / 100,
        events: events.length,
        admins: admins.length
      });
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchStatsAndActivities();
}, []);


  const statCards = [
    {
      title: 'Donations',
      value: `₹${stats.donations.toLocaleString()}`,
      icon: IndianRupee,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Upcoming Events',
      value: stats.events,
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Admins',
      value: stats.admins,
      icon: UserCheck,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-red-100">Welcome back! Here's what's happening with your trust today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl lg:text-3xl font-bold text-gray-900">{loading ? "..." : stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-full`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-red-600" />
              Recent Successful Donations
            </h2>
            <button className="text-sm text-red-600 hover:text-red-800 font-medium">
              View All
            </button>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : recentActivities.length === 0 ? (
            <p className="text-gray-500">No successful donations found.</p>
          ) : (
            <div className="space-y-4">
              {recentActivities.slice(0, 5).map((donation) => (
                <div key={donation._id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="bg-green-100 p-2 rounded-full">
                    <IndianRupee className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      Donation Received • <span className="text-green-600 font-bold">₹{donation.amount / 100}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">{donation.donorName || "Anonymous"}</span>
                      {donation.donorEmail && <span className="ml-2 text-gray-500">• {donation.donorEmail}</span>}
                      {donation.donorPhone && <span className="ml-2 text-gray-500">• {donation.donorPhone}</span>}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(donation.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
