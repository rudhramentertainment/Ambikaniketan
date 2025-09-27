import React, { useEffect, useState } from 'react';
import { Images, Video, Calendar, Plus, Edit, Trash2, Eye } from 'lucide-react';

const Galleries = ({ initialTab = 'photos' }) => {
  const [activeTab, setActiveTab] = useState('photos');

  const photoGalleries = [
    {
      id: 1,
      name: 'Community Health Drive 2024',
      images: 45,
      created: '2024-01-15',
      status: 'Published'
    },
    {
      id: 2,
      name: 'Educational Workshop',
      images: 32,
      created: '2024-01-10',
      status: 'Draft'
    },
    {
      id: 3,
      name: 'Environmental Awareness Campaign',
      images: 28,
      created: '2024-01-05',
      status: 'Published'
    }
  ];

  const videoGalleries = [
    {
      id: 1,
      name: 'Annual Celebration 2024',
      videos: 8,
      duration: '45 min',
      created: '2024-01-12',
      status: 'Published'
    },
    {
      id: 2,
      name: 'Volunteer Training',
      videos: 5,
      duration: '25 min',
      created: '2024-01-08',
      status: 'Published'
    }
  ];

  const eventGalleries = [
    {
      id: 1,
      name: 'Blood Donation Camp',
      type: 'Mixed',
      items: 67,
      created: '2024-01-18',
      status: 'Published'
    },
    {
      id: 2,
      name: 'Tree Plantation Drive',
      type: 'Photos',
      items: 89,
      created: '2024-01-14',
      status: 'Published'
    }
  ];

  const tabs = [
    { id: 'photos', name: 'Photo Gallery', icon: Images },
    { id: 'videos', name: 'Video Gallery', icon: Video },
    { id: 'events', name: 'Event Gallery', icon: Calendar }
  ];

  const renderContent = () => {
    let data = [];
    let type = '';

    switch (activeTab) {
      case 'photos':
        data = photoGalleries;
        type = 'Photo';
        break;
      case 'videos':
        data = videoGalleries;
        type = 'Video';
        break;
      case 'events':
        data = eventGalleries;
        type = 'Event';
        break;
      default:
        data = photoGalleries;
        type = 'Photo';
    }

    useEffect(() => {
      const tab = localStorage.getItem('galleryTab');
      if (tab === 'Video Gallery') setActiveTab('videos');
      else if (tab === 'Event Gallery') setActiveTab('events');
      else setActiveTab('photos');
    }, []);


    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
              {activeTab === 'photos' && <Images className="h-16 w-16 text-red-400" />}
              {activeTab === 'videos' && <Video className="h-16 w-16 text-red-400" />}
              {activeTab === 'events' && <Calendar className="h-16 w-16 text-red-400" />}
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>

              <div className="space-y-2 text-sm text-gray-600">
                {item.images && <p>{item.images} images</p>}
                {item.videos && <p>{item.videos} videos • {item.duration}</p>}
                {item.items && <p>{item.items} items • {item.type}</p>}
                <p>Created: {new Date(item.created).toLocaleDateString()}</p>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className={`px-2 py-1 text-xs rounded-full ${item.status === 'Published'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                  }`}>
                  {item.status}
                </span>

                <div className="flex space-x-2">
                  <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye size={16} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gallery Management</h1>
          <p className="text-gray-600">Manage your photo, video, and event galleries</p>
        </div>
        <button className="bg-red-900 text-white px-4 py-2 rounded-lg hover:bg-red-800 transition-colors flex items-center">
          <Plus size={20} className="mr-2" />
          Create New Gallery
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors ${activeTab === tab.id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                <tab.icon size={18} className="mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Galleries;