'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Heart, Clock, IndianRupee, Plus } from 'lucide-react';

interface ServiceCardProps {
  service: {
    id: number;
    name: string;
    category: string;
    description: string;
    duration: string;
    price: number;
    image: string;
    color: string;
  };
  onBook: () => void;
}

export default function ServiceCard({ service, onBook }: ServiceCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Container */}
      <div
        className={`relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}
      >
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#ECF4E8] to-[#F0FFDF]">
          <Image
            src={service.image || "/placeholder.svg"}
            alt={service.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {/* Overlay Gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
          ></div>

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-white bg-opacity-90 backdrop-blur-sm rounded-full text-sm font-semibold text-[#93BFC7]">
              {service.category}
            </span>
          </div>

          {/* Favorite Button */}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2 hover:bg-opacity-100 transition-all transform hover:scale-110"
          >
            <Heart
              size={20}
              className={`transition-colors ${
                isFavorite
                  ? 'fill-[#FFAAB8] text-[#FFAAB8]'
                  : 'text-[#FFAAB8]'
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 line-clamp-2">
              {service.name}
            </h3>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {service.description}
            </p>
          </div>

          {/* Details */}
          <div className="flex items-center gap-4 text-sm text-gray-700 border-t border-b border-[#ECF4E8] py-3">
            <div className="flex items-center gap-1">
              <Clock size={16} className="text-[#93BFC7]" />
              <span>{service.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <IndianRupee size={16} className="text-[#A8DF8E]" />
              <span className="font-semibold">{service.price}</span>
            </div>
          </div>

          {/* Book Button */}
          <Button
            onClick={onBook}
            className="w-full bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white hover:shadow-lg transition-all transform hover:scale-102 font-medium py-2 flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Book Now
          </Button>
        </div>

        {/* Accent Line */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} transform origin-left transition-transform duration-300 ${
            isHovered ? 'scale-x-100' : 'scale-x-0'
          }`}
        ></div>
      </div>
    </div>
  );
}
