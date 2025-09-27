import React from 'react';
import { Users, IndianRupee, Calendar, UserCheck, TrendingUp, Activity } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Leads',
      value: '120',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Donations',
      value: '₹5,20,000',
      icon: IndianRupee,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Upcoming Events',
      value: '8',
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Admins',
      value: '5',
      icon: UserCheck,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'New donation received',
      user: 'Anonymous Donor',
      amount: '₹15,000',
      time: '2 hours ago'
    },
    {
      id: 2,
      action: 'Event created',
      user: 'Admin User',
      event: 'Community Health Drive',
      time: '4 hours ago'
    },
    {
      id: 3,
      action: 'New lead registered',
      user: 'Rahul Sharma',
      phone: '+91 98765 43210',
      time: '6 hours ago'
    },
    {
      id: 4,
      action: 'Gallery updated',
      user: 'Content Manager',
      gallery: 'Event Photos 2024',
      time: '1 day ago'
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
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-full`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-red-600" />
              Recent Activities
            </h2>
            <button className="text-sm text-red-600 hover:text-red-800 font-medium">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="bg-red-100 p-2 rounded-full">
                  <Activity className="h-4 w-4 text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">
                    by <span className="font-medium">{activity.user}</span>
                    {activity.amount && <span className="text-green-600 ml-1">• {activity.amount}</span>}
                    {activity.event && <span className="text-blue-600 ml-1">• {activity.event}</span>}
                    {activity.phone && <span className="text-gray-500 ml-1">• {activity.phone}</span>}
                    {activity.gallery && <span className="text-purple-600 ml-1">• {activity.gallery}</span>}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          
          {/* Monthly Progress */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Monthly Progress
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Donation Goal</span>
                  <span className="text-sm font-bold text-gray-900">86%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '86%'}}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">₹4,30,000 of ₹5,00,000 goal</p>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Event Attendance</span>
                  <span className="text-sm font-bold text-gray-900">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">460 of 500 expected attendees</p>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Lead Conversion</span>
                  <span className="text-sm font-bold text-gray-900">68%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{width: '68%'}}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">82 of 120 leads converted</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-red-900 text-white py-2 px-4 rounded-lg hover:bg-red-800 transition-colors text-sm font-medium">
                Add New Event
              </button>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                Record Donation
              </button>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Add New Lead
              </button>
              <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                View Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;