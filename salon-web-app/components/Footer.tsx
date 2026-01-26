'use client';

import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Location */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <MapPin size={24} />
              <h3 className="text-xl font-bold">Location</h3>
            </div>
            <p className="text-sm leading-relaxed">
              Eva Aesthetics<br />
              123 Beauty Lane<br />
              Jamnagar, Gujarat 361001<br />
              India
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold">Contact Us</h3>
            <div className="flex items-center gap-3">
              <Phone size={20} />
              <a href="tel:+919876543210" className="hover:underline">
                +91 9876543210
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={20} />
              <a href="mailto:info@evaaesthetics.com" className="hover:underline">
                info@evaaesthetics.com
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-bold">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/evaaesthetics"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com/evaaesthetics"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://linkedin.com/company/evaaesthetics"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://twitter.com/evaaesthetics"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
                aria-label="Twitter"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white border-opacity-30 pt-8">
          <p className="text-center text-sm">
            &copy; 2026 Eva Aesthetics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}