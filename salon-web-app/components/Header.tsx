'use client';

import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  user: any;
  onAuthClick: () => void;
  onLogout: () => void;
}

export default function Header({ user, onAuthClick, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white bg-opacity-95 backdrop-blur-md shadow-sm border-b border-[#ABE7B2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A8DF8E] to-[#93BFC7] flex items-center justify-center text-white font-bold text-lg">
              EA
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] bg-clip-text text-transparent">
                Eva Aesthetics
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-gray-700 hover:text-[#A8DF8E] transition-colors font-medium">
              Services
            </button>
            <button className="text-gray-700 hover:text-[#A8DF8E] transition-colors font-medium">
              About
            </button>
            <button className="text-gray-700 hover:text-[#A8DF8E] transition-colors font-medium">
              Contact
            </button>

            {user ? (
              <div className="flex items-center gap-3 border-l border-[#ABE7B2] pl-4">
                <span className="text-gray-700">Hi, {user.name}</span>
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 border-[#A8DF8E] text-[#A8DF8E] hover:bg-[#ECF4E8] bg-transparent"
                >
                  <LogOut size={16} />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={onAuthClick}
                className="bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white hover:shadow-lg transition-shadow"
              >
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="text-[#A8DF8E]" size={24} />
            ) : (
              <Menu className="text-[#A8DF8E]" size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-[#ABE7B2] mt-4 pt-4">
            <div className="flex flex-col gap-3">
              <button className="text-gray-700 hover:text-[#A8DF8E] text-left py-2">
                Services
              </button>
              <button className="text-gray-700 hover:text-[#A8DF8E] text-left py-2">
                About
              </button>
              <button className="text-gray-700 hover:text-[#A8DF8E] text-left py-2">
                Contact
              </button>
              {user ? (
                <div className="flex gap-2 pt-2">
                  <span className="text-gray-700 flex-1">Hi, {user.name}</span>
                  <Button
                    onClick={onLogout}
                    size="sm"
                    className="flex-1 bg-[#FFAAB8] text-white hover:bg-[#FFD8DF]"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={onAuthClick}
                  className="w-full bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
