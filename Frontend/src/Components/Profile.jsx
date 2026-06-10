import React, { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Phone, MapPin, Droplet, AlertCircle, Activity, Edit2, Save, X, CheckCircle, Calendar, Globe, Bell, Shield } from "lucide-react";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const stateDistrictMap = {
    bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur"],
    up: ["Lucknow", "Kanpur", "Varanasi"],
    maharashtra: ["Mumbai", "Pune", "Nagpur"],
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:8080/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) {
          setProfile(res.data.data);
          setForm(res.data.data);
        } else {
          setError(res.data.message || "Failed to fetch profile");
        }
      } catch (err) {
        setError(err.response?.data?.message || "Server error");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      for (let key in form) {
        if (form[key] !== undefined) formData.append(key, form[key]);
      }

      const res = await axios.put("http://localhost:8080/auth/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data.success) {
        setProfile(res.data.data);
        setSuccess("Profile updated successfully!");
        setTimeout(() => setSuccess(""), 3000);
        setEditMode(false);
      } else {
        setError(res.data.message || "Update failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600 text-lg">Loading your profile...</p>
      </div>
    </div>
  );

  if (error && !profile) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Error Loading Profile</h3>
        <p className="text-red-600">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg shadow-md">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
              <p className="text-green-700 font-medium">{success}</p>
            </div>
          </div>
        )}

        {/* Main Profile Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header Section */}
          <div className="px-8 py-12 relative" style={{backgroundColor: '#e0f7fa'}}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 opacity-10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-200 opacity-10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative">
              {/* User Info */}
              <div className="text-center">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                  {profile?.name || "User Name"}
                </h1>
               
                <div className="inline-block bg-white bg-opacity-70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <p className="text-gray-700 text-sm">ID: <span className="font-mono font-semibold">{profile?.uniqueUserId}</span></p>
                </div>
              </div>

              {/* Edit Button */}
              {!editMode && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setEditMode(true)}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 flex items-center gap-2 font-semibold"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-10">
            
            {/* Contact Information */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Email */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-blue-300 transition-colors">
                    <p className="text-gray-800 font-medium">{profile?.email || "N/A"}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="phoneNumber"
                      value={form.phoneNumber || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Enter phone number"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-blue-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.phoneNumber || "N/A"}</p>
                    </div>
                  )}
                </div>

                {/* Address */}
                <div className="group md:col-span-2 lg:col-span-1">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Address
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="address"
                      value={form.address || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Enter address"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-blue-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.address || "N/A"}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Location Details */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-indigo-600 rounded-full"></div>
                Location Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* State */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 block">State</label>
                  {editMode ? (
                    <select
                      name="state"
                      value={form.state || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      {Object.keys(stateDistrictMap).map((st) => (
                        <option key={st} value={st}>{st.toUpperCase()}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-indigo-300 transition-colors">
                      <p className="text-gray-800 font-medium capitalize">{profile?.state || "N/A"}</p>
                    </div>
                  )}
                </div>

                {/* District */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 block">District</label>
                  {editMode ? (
                    <select
                      name="district"
                      value={form.district || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    >
                      {(stateDistrictMap[form.state] || []).map((dist) => (
                        <option key={dist} value={dist}>{dist}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-indigo-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.district || "N/A"}</p>
                    </div>
                  )}
                </div>

                {/* Pincode */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 block">Pincode</label>
                  {editMode ? (
                    <input
                      type="text"
                      name="pincode"
                      value={form.pincode || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Enter pincode"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-indigo-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.pincode || "N/A"}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Medical Information */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-red-600 rounded-full"></div>
                Medical Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Blood Group */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Droplet className="w-4 h-4" />
                    Blood Group
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="bloodGroup"
                      value={form.bloodGroup || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g., O+"
                    />
                  ) : (
                    <div className="bg-red-50 rounded-lg p-4 border border-red-200 group-hover:border-red-300 transition-colors">
                      <p className="text-red-700 font-bold text-lg">{profile?.bloodGroup || "N/A"}</p>
                    </div>
                  )}
                </div>

                {/* Allergies */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Allergies
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="allergies"
                      value={form.allergies || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Enter allergies"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-red-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.allergies || "None"}</p>
                    </div>
                  )}
                </div>

                {/* Chronic Diseases */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Chronic Diseases
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="chronicDiseases"
                      value={form.chronicDiseases || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Enter conditions"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-red-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.chronicDiseases || "None"}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Preferences & Settings */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-purple-600 rounded-full"></div>
                Preferences & Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Language */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Language
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="language"
                      value={form.language || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="e.g., English"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-purple-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.language || "N/A"}</p>
                    </div>
                  )}
                </div>

                {/* Notification Preference */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Notifications
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="notificationPreference"
                      value={form.notificationPreference || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Notification settings"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-purple-300 transition-colors">
                      <p className="text-gray-800 font-medium">
                        {profile?.notificationPreference 
                          ? typeof profile.notificationPreference === 'object' 
                            ? JSON.stringify(profile.notificationPreference) 
                            : profile.notificationPreference
                          : "N/A"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Risk Category */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Risk Category
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name="riskCategory"
                      value={form.riskCategory || ""}
                      onChange={handleChange}
                      className="w-full bg-white rounded-lg p-4 border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Risk level"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-purple-300 transition-colors">
                      <p className="text-gray-800 font-medium">{profile?.riskCategory || "N/A"}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Account Status */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-green-600 rounded-full"></div>
                Account Status
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Active Status */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 block">Status</label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-green-300 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${profile?.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <p className="text-gray-800 font-medium">{profile?.isActive ? "Active" : "Inactive"}</p>
                    </div>
                  </div>
                </div>

                {/* Created At */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Created At
                  </label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-green-300 transition-colors">
                    <p className="text-gray-800 font-medium">
                      {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                </div>

                {/* Updated At */}
                <div className="group">
                  <label className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Last Updated
                  </label>
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 group-hover:border-green-300 transition-colors">
                    <p className="text-gray-800 font-medium">
                      {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString() : "N/A"}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Action Buttons */}
            {editMode && (
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6 border-t border-gray-200">
                <button
                  onClick={handleUpdate}
                  disabled={loading}
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-5 h-5" />
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  onClick={() => {
                    setEditMode(false);
                    setForm(profile);
                  }}
                  disabled={loading}
                  className="bg-gray-500 text-white px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-600 transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <X className="w-5 h-5" />
                  Cancel
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center">
          <p className="text-gray-500 text-sm">
            Last updated: {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : "N/A"}
          </p>
        </div>

      </div>
    </div>
  );
};

export default Profile;