import React, { useState } from 'react';
import { 
  Monitor, 
  Smartphone, 
  Tablet, 
  MapPin, 
  Clock, 
  LogOut,
  Shield,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const LoginSession = () => {
  const [sessions, setSessions] = useState([
    {
      id: 1,
      device: 'Desktop - Chrome',
      location: 'Mumbai, Maharashtra, India',
      ip: '192.168.1.100',
      lastActive: '2024-01-20T10:30:00Z',
      isCurrent: true,
      deviceType: 'desktop'
    },
    {
      id: 2,
      device: 'Mobile - Safari',
      location: 'Mumbai, Maharashtra, India',
      ip: '192.168.1.105',
      lastActive: '2024-01-19T15:45:00Z',
      isCurrent: false,
      deviceType: 'mobile'
    },
    {
      id: 3,
      device: 'Tablet - Firefox',
      location: 'Pune, Maharashtra, India',
      ip: '10.0.0.50',
      lastActive: '2024-01-18T09:20:00Z',
      isCurrent: false,
      deviceType: 'tablet'
    },
    {
      id: 4,
      device: 'Desktop - Chrome',
      location: 'Delhi, NCR, India',
      ip: '203.122.45.78',
      lastActive: '2024-01-17T14:10:00Z',
      isCurrent: false,
      deviceType: 'desktop',
      suspicious: true
    }
  ]);

  const getDeviceIcon = (deviceType) => {
    switch (deviceType) {
      case 'desktop':
        return Monitor;
      case 'mobile':
        return Smartphone;
      case 'tablet':
        return Tablet;
      default:
        return Monitor;
    }
  };

  const formatLastActive = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Active now';
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} days ago`;
    }
  };

  const handleLogoutSession = (sessionId) => {
    if (window.confirm('Are you sure you want to logout this session?')) {
      setSessions(prev => prev.filter(session => session.id !== sessionId));
    }
  };

  const handleLogoutAllOther = () => {
    if (window.confirm('Are you sure you want to logout all other sessions?')) {
      setSessions(prev => prev.filter(session => session.isCurrent));
    }
  };

  const activeSessions = sessions.filter(s => !s.isCurrent).length;
  const suspiciousSessions = sessions.filter(s => s.suspicious).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-2xl font-bold text-gray-900">Login Sessions</h1>
        <p className="text-gray-600 mt-2">Manage your active sessions and security</p>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Sessions</p>
              <p className="text-2xl font-bold text-gray-900">{sessions.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Other Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeSessions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Suspicious</p>
              <p className="text-2xl font-bold text-gray-900">{suspiciousSessions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Session Management</h3>
            <p className="text-sm text-gray-600">Manage all your login sessions across devices</p>
          </div>
          <button
            onClick={handleLogoutAllOther}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
          >
            <LogOut size={20} className="mr-2" />
            Logout All Other Sessions
          </button>
        </div>
      </div>

      {/* Sessions List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Active Sessions</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {sessions.map((session) => {
            const DeviceIcon = getDeviceIcon(session.deviceType);
            
            return (
              <div key={session.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${
                      session.suspicious 
                        ? 'bg-red-100' 
                        : session.isCurrent 
                          ? 'bg-green-100' 
                          : 'bg-gray-100'
                    }`}>
                      <DeviceIcon className={`h-6 w-6 ${
                        session.suspicious 
                          ? 'text-red-600' 
                          : session.isCurrent 
                            ? 'text-green-600' 
                            : 'text-gray-600'
                      }`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-medium text-gray-900">
                          {session.device}
                        </h4>
                        {session.isCurrent && (
                          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                            Current Session
                          </span>
                        )}
                        {session.suspicious && (
                          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                            Suspicious
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-2" />
                          <span>{session.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock size={14} className="mr-2" />
                          <span>{formatLastActive(session.lastActive)}</span>
                        </div>
                        <div>
                          <span className="font-medium">IP Address:</span> {session.ip}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {!session.isCurrent && (
                    <button
                      onClick={() => handleLogoutSession(session.id)}
                      className="ml-4 px-3 py-2 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <LogOut size={16} className="mr-1 inline" />
                      Logout
                    </button>
                  )}
                </div>

                {session.suspicious && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-red-600 mr-2 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-medium text-red-800">Suspicious Activity Detected</h5>
                        <p className="text-sm text-red-700 mt-1">
                          This session was detected from an unusual location. If this wasn't you, 
                          please logout this session and change your password immediately.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-blue-900 mb-4">Security Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <ul className="space-y-2">
            <li>• Always logout when using shared computers</li>
            <li>• Regularly review your active sessions</li>
            <li>• Use strong, unique passwords</li>
          </ul>
          <ul className="space-y-2">
            <li>• Enable two-factor authentication</li>
            <li>• Keep your devices updated</li>
            <li>• Report suspicious activities immediately</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LoginSession;