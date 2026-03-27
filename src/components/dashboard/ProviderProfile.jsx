import React, { useState, useEffect } from 'react';
import { FaCamera, FaSave, FaTimes, FaPlus, FaTrash } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import api from '../../api';
import toast from 'react-hot-toast';

const ProviderProfile = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    serviceType: '',
    experience: '',
    description: '',
    hourlyRate: '',
    languages: [],
    qualifications: [],
    availability: [],
    profileImage: null,
    gallery: []
  });

  const [newLanguage, setNewLanguage] = useState('');
  const [newQualification, setNewQualification] = useState('');
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        serviceType: user.providerProfile?.serviceType || '',
        experience: user.providerProfile?.experience || '',
        description: user.providerProfile?.description || '',
        hourlyRate: user.providerProfile?.hourlyRate || '',
        languages: user.providerProfile?.languages || ['English', 'Kinyarwanda'],
        qualifications: user.providerProfile?.qualifications || [],
        availability: user.providerProfile?.availability || [
          { day: 'Monday', slots: [] },
          { day: 'Tuesday', slots: [] },
          { day: 'Wednesday', slots: [] },
          { day: 'Thursday', slots: [] },
          { day: 'Friday', slots: [] },
          { day: 'Saturday', slots: [] }
        ],
        profileImage: user.profileImage || null,
        gallery: user.providerProfile?.gallery || []
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setProfileData(prev => ({
          ...prev,
          profileImage: file
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addLanguage = () => {
    if (newLanguage && !profileData.languages.includes(newLanguage)) {
      setProfileData(prev => ({
        ...prev,
        languages: [...prev.languages, newLanguage]
      }));
      setNewLanguage('');
    }
  };

  const removeLanguage = (lang) => {
    setProfileData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  const addQualification = () => {
    if (newQualification) {
      setProfileData(prev => ({
        ...prev,
        qualifications: [...prev.qualifications, newQualification]
      }));
      setNewQualification('');
    }
  };

  const removeQualification = (qual) => {
    setProfileData(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter(q => q !== qual)
    }));
  };

  const updateAvailability = (dayIndex, timeSlot) => {
    const newAvailability = [...profileData.availability];
    const slots = newAvailability[dayIndex].slots;
    
    if (!slots.includes(timeSlot)) {
      slots.push(timeSlot);
      slots.sort();
    }
    
    setProfileData(prev => ({
      ...prev,
      availability: newAvailability
    }));
  };

  const removeTimeSlot = (dayIndex, slotIndex) => {
    const newAvailability = [...profileData.availability];
    newAvailability[dayIndex].slots.splice(slotIndex, 1);
    setProfileData(prev => ({
      ...prev,
      availability: newAvailability
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      Object.keys(profileData).forEach(key => {
        if (key === 'profileImage' && profileData[key] instanceof File) {
          formData.append('profileImage', profileData[key]);
        } else if (key === 'languages' || key === 'qualifications' || key === 'availability' || key === 'gallery') {
          formData.append(key, JSON.stringify(profileData[key]));
        } else {
          formData.append(key, profileData[key]);
        }
      });

      const response = await api.put('/provider/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Update user context
      setUser(response.data.data.user);
      toast.success('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  if (!profileData) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="btn-primary"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              <FaTimes className="inline mr-2" /> Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary"
            >
              <FaSave className="inline mr-2" />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Profile Picture</h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden">
                {previewImage || profileData.profileImage ? (
                  <img 
                    src={previewImage || profileData.profileImage} 
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-100">
                    <span className="text-3xl font-bold text-primary-600">
                      {profileData.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
              {editing && (
                <label className="absolute bottom-0 right-0 bg-primary-600 text-white p-2 rounded-full cursor-pointer hover:bg-primary-700">
                  <FaCamera size={12} />
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600">
                Upload a professional profile picture. 
                Recommended size: 400x400px
              </p>
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleInputChange}
                disabled={!editing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleInputChange}
                disabled={!editing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={profileData.phone}
                onChange={handleInputChange}
                disabled={!editing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={profileData.address}
                onChange={handleInputChange}
                disabled={!editing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>
          </div>
        </div>

        {/* Professional Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Professional Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Type
              </label>
              <select
                name="serviceType"
                value={profileData.serviceType}
                onChange={handleInputChange}
                disabled={!editing}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              >
                <option value="">Select Service</option>
                <option value="plumber">Plumber</option>
                <option value="electrician">Electrician</option>
                <option value="carpenter">Carpenter</option>
                <option value="cleaner">Cleaner</option>
                <option value="babysitter">Babysitter</option>
                <option value="mechanic">Mechanic</option>
                <option value="painter">Painter</option>
                <option value="gardener">Gardener</option>
                <option value="chef">Chef</option>
                <option value="driver">Driver</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Years of Experience
              </label>
              <input
                type="number"
                name="experience"
                value={profileData.experience}
                onChange={handleInputChange}
                disabled={!editing}
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hourly Rate (RWF)
              </label>
              <input
                type="number"
                name="hourlyRate"
                value={profileData.hourlyRate}
                onChange={handleInputChange}
                disabled={!editing}
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description / Bio
              </label>
              <textarea
                name="description"
                value={profileData.description}
                onChange={handleInputChange}
                disabled={!editing}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
                placeholder="Tell customers about your skills and experience..."
              />
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Languages</h2>
          <div className="flex flex-wrap gap-2 mb-3">
            {profileData.languages.map((lang, index) => (
              <span key={index} className="inline-flex items-center px-3 py-1 bg-gray-100 rounded-full">
                {lang}
                {editing && (
                  <button
                    type="button"
                    onClick={() => removeLanguage(lang)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <FaTrash size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>
          
          {editing && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                placeholder="Add language..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="button"
                onClick={addLanguage}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <FaPlus />
              </button>
            </div>
          )}
        </div>

        {/* Qualifications */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Qualifications & Certifications</h2>
          <div className="space-y-2 mb-3">
            {profileData.qualifications.map((qual, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span>{qual}</span>
                {editing && (
                  <button
                    type="button"
                    onClick={() => removeQualification(qual)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          {editing && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newQualification}
                onChange={(e) => setNewQualification(e.target.value)}
                placeholder="Add qualification..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="button"
                onClick={addQualification}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <FaPlus />
              </button>
            </div>
          )}
        </div>

        {/* Availability */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Availability</h2>
          <div className="space-y-4">
            {profileData.availability.map((day, dayIndex) => (
              <div key={day.day} className="border-b pb-4 last:border-0">
                <h3 className="font-medium mb-2">{day.day}</h3>
                <div className="flex flex-wrap gap-2 mb-2">
                  {day.slots.map((slot, slotIndex) => (
                    <span key={slotIndex} className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                      {slot}
                      {editing && (
                        <button
                          type="button"
                          onClick={() => removeTimeSlot(dayIndex, slotIndex)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          <FaTrash size={10} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                
                {editing && (
                  <select
                    onChange={(e) => updateAvailability(dayIndex, e.target.value)}
                    value=""
                    className="mt-2 px-3 py-1 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="">Add time slot</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Preview Section */}
        {!editing && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Public Profile Preview</h2>
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-600">
                    {profileData.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{profileData.name}</h3>
                  <p className="text-primary-600 capitalize">{profileData.serviceType}</p>
                  <div className="flex items-center mt-1">
                    <FaStar className="text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-sm text-gray-500 ml-2">(124 reviews)</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 mb-4">{profileData.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Experience:</span>
                  <span className="ml-2 font-medium">{profileData.experience} years</span>
                </div>
                <div>
                  <span className="text-gray-500">Hourly Rate:</span>
                  <span className="ml-2 font-medium">{profileData.hourlyRate} RWF</span>
                </div>
                <div>
                  <span className="text-gray-500">Languages:</span>
                  <span className="ml-2 font-medium">{profileData.languages.join(', ')}</span>
                </div>
                <div>
                  <span className="text-gray-500">Location:</span>
                  <span className="ml-2 font-medium">{profileData.address}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ProviderProfile;