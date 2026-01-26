'use client';

import React from "react"

import { useState } from 'react';
import { X, Mail, Lock, User, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AuthModalProps {
  isLogin: boolean;
  onClose: () => void;
  onSuccess: (userData: any) => void;
  onSwitchMode: (isLogin: boolean) => void;
}
const API_URL = process.env.NEXT_PUBLIC_API_URL;
export default function AuthModal({
  isLogin,
  onClose,
  onSuccess,
  onSwitchMode,
}: AuthModalProps) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(
          isLogin
            ? { email: formData.email, password: formData.password }
            : formData
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      onSuccess(data.user || { email: formData.email, name: formData.name });
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in slide-in-from-bottom-4 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] bg-clip-text text-transparent">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-600 mt-2">
            {isLogin
              ? 'Sign in to book your appointments'
              : 'Join Eva Aesthetics today'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Field (Signup only) */}
          {!isLogin && (
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#A8DF8E]">
                <User size={20} />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                className="w-full pl-12 pr-4 py-3 border-2 border-[#ABE7B2] rounded-lg focus:outline-none focus:border-[#A8DF8E] bg-[#ECF4E8] transition-colors"
              />
            </div>
          )}

          {/* Phone Field (Signup only) */}
          {!isLogin && (
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#A8DF8E]">
                <Phone size={20} />
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required={!isLogin}
                className="w-full pl-12 pr-4 py-3 border-2 border-[#ABE7B2] rounded-lg focus:outline-none focus:border-[#A8DF8E] bg-[#ECF4E8] transition-colors"
              />
            </div>
          )}

          {/* Email Field */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#A8DF8E]">
              <Mail size={20} />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 border-2 border-[#ABE7B2] rounded-lg focus:outline-none focus:border-[#A8DF8E] bg-[#ECF4E8] transition-colors"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#A8DF8E]">
              <Lock size={20} />
            </div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 border-2 border-[#ABE7B2] rounded-lg focus:outline-none focus:border-[#A8DF8E] bg-[#ECF4E8] transition-colors"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white hover:shadow-lg transition-all font-semibold text-lg mt-6"
          >
            {loading ? 'Loading...' : isLogin ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#ABE7B2]"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-600">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
            </span>
          </div>
        </div>

        {/* Switch Mode Button */}
        <Button
          type="button"
          onClick={() => onSwitchMode(!isLogin)}
          variant="outline"
          className="w-full border-2 border-[#FFAAB8] text-[#FFAAB8] hover:bg-[#FFD8DF]"
        >
          {isLogin ? 'Create Account' : 'Sign In'}
        </Button>
      </div>
    </div>
  );
}
