'use client';

import { Button } from '@/components/ui/button';
import { Sparkles, Heart } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ECF4E8] border border-[#ABE7B2]">
                <Sparkles size={18} className="text-[#A8DF8E]" />
                <span className="text-sm font-medium text-[#93BFC7]">
                  Transform Your Beauty
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#A8DF8E] via-[#93BFC7] to-[#FFAAB8] bg-clip-text text-transparent leading-tight">
                Your Beauty, Our Passion
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Experience luxury beauty treatments at Eva Aesthetics. From hair care
                to skincare, nails to makeup – discover the perfect service for you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white hover:shadow-xl transition-all transform hover:scale-105"
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-[#FFAAB8] text-[#FFAAB8] hover:bg-[#FFD8DF] hover:text-[#FFAAB8] bg-transparent"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="space-y-2">
                <p className="text-3xl font-bold text-[#A8DF8E]">14+</p>
                <p className="text-sm text-gray-600">Premium Services</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-[#93BFC7]">500+</p>
                <p className="text-sm text-gray-600">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold text-[#FFAAB8]">5★</p>
                <p className="text-sm text-gray-600">Rating</p>
              </div>
            </div>
          </div>

          {/* Right Visual - Gradient Card */}
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-[#CBF3BB] via-[#ABE7B2] to-[#93BFC7] rounded-3xl opacity-20 blur-2xl"></div>
            <div className="relative bg-gradient-to-br from-[#ECF4E8] to-[#F0FFDF] rounded-3xl p-8 border-2 border-[#ABE7B2] space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#A8DF8E] flex items-center justify-center">
                  <Heart size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Professional Care</p>
                  <p className="text-sm text-gray-600">Expert stylists & therapists</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#93BFC7] flex items-center justify-center">
                  <Sparkles size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Premium Products</p>
                  <p className="text-sm text-gray-600">Best quality materials</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FFAAB8] flex items-center justify-center">
                  <Heart size={24} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Relaxing Atmosphere</p>
                  <p className="text-sm text-gray-600">Peaceful & welcoming</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
