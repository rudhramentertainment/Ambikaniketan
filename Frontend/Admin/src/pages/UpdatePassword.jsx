import React, { useState } from 'react';
import { Lock, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import toast, { Toaster } from "react-hot-toast";
import api from "../api"; // axios instance with baseURL

const UpdatePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordRequirements = [
    { text: 'At least 8 characters long', regex: /.{8,}/ },
    { text: 'Contains uppercase letter', regex: /[A-Z]/ },
    { text: 'Contains lowercase letter', regex: /[a-z]/ },
    { text: 'Contains number', regex: /\d/ },
    { text: 'Contains special character', regex: /[!@#$%^&*(),.?":{}|<>]/ }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.oldPassword) {
      newErrors.oldPassword = 'Current password is required';
    }

    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else {
      const failedRequirements = passwordRequirements.filter(
        req => !req.regex.test(formData.newPassword)
      );
      if (failedRequirements.length > 0) {
        newErrors.newPassword = 'Password does not meet requirements';
      }
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (formData.oldPassword === formData.newPassword) {
      newErrors.newPassword = 'New password must be different from old password';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await api.put(
        "/admin/update-password",
        {
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword
        },
        { withCredentials: true } // send cookies
      );

      toast.success(res.data.message || "Password updated successfully 🎉");

      setFormData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      console.error("Update password error:", error);
      const msg =
        error.response?.data?.message || "Failed to update password. Please try again.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const checkRequirement = (requirement) => {
    return requirement.regex.test(formData.newPassword);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Update Password</h1>
        <p className="text-gray-600 mt-2">
          Keep your account secure with a strong password
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Old Password */}
          <PasswordInput
            label="Current Password"
            name="oldPassword"
            value={formData.oldPassword}
            onChange={handleInputChange}
            show={showPasswords.old}
            toggle={() => togglePasswordVisibility("old")}
            error={errors.oldPassword}
          />

          {/* New Password */}
          <PasswordInput
            label="New Password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleInputChange}
            show={showPasswords.new}
            toggle={() => togglePasswordVisibility("new")}
            error={errors.newPassword}
          />

          {/* Requirements */}
          {formData.newPassword && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Password Requirements:
              </h4>
              <div className="space-y-2">
                {passwordRequirements.map((req, i) => (
                  <div key={i} className="flex items-center">
                    {checkRequirement(req) ? (
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500 mr-2" />
                    )}
                    <span
                      className={`text-sm ${
                        checkRequirement(req)
                          ? "text-green-700"
                          : "text-red-700"
                      }`}
                    >
                      {req.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm New Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            show={showPasswords.confirm}
            toggle={() => togglePasswordVisibility("confirm")}
            error={errors.confirmPassword}
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
              isSubmitting
                ? "bg-red-400 cursor-not-allowed"
                : "bg-red-900 hover:bg-red-800"
            }`}
          >
            {isSubmitting ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

const PasswordInput = ({ label, name, value, onChange, show, toggle, error }) => (
  <div>
    <label
      htmlFor={name}
      className="block text-sm font-medium text-gray-700 mb-2"
    >
      {label}
    </label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Lock className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type={show ? "text" : "password"}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`block w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 ${
          error ? "border-red-300" : "border-gray-300"
        }`}
        placeholder={`Enter your ${label.toLowerCase()}`}
      />
      <button
        type="button"
        className="absolute inset-y-0 right-0 pr-3 flex items-center"
        onClick={toggle}
      >
        {show ? (
          <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
        ) : (
          <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
        )}
      </button>
    </div>
    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
  </div>
);

export default UpdatePassword;
