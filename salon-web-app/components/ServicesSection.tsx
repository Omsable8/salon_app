'use client';

import { useState, useMemo } from 'react';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown } from 'lucide-react';

interface ServicesSectionProps {
  onBookClick: (service: any) => void;
  user?: any;
}

const SERVICES = [
  {
    id: 1,
    name: 'Haircut',
    category: 'Hair',
    description: 'Precision cut with consultation',
    duration: '1 hour',
    price: 500,
    image: '/services/haircut.jpg',
    color: 'from-[#A8DF8E] to-[#CBF3BB]',
  },
  {
    id: 2,
    name: 'Hair Coloring',
    category: 'Hair',
    description: 'Full color service',
    duration: '1 hour',
    price: 1500,
    image: '/services/hair-coloring.jpg',
    color: 'from-[#CBF3BB] to-[#ABE7B2]',
  },
  {
    id: 3,
    name: 'Hair Spa',
    category: 'Hair',
    description: 'Deep conditioning treatment',
    duration: '1 hour',
    price: 800,
    image: '/services/hair-spa.jpg',
    color: 'from-[#ABE7B2] to-[#93BFC7]',
  },
  {
    id: 4,
    name: 'Blowdry',
    category: 'Hair',
    description: 'Styling & blowdry',
    duration: '1 hour',
    price: 400,
    image: '/services/blowdry.jpg',
    color: 'from-[#93BFC7] to-[#FFAAB8]',
  },
  {
    id: 5,
    name: 'Facial (Basic)',
    category: 'Skincare',
    description: 'Cleanse, exfoliate, moisturize',
    duration: '1 hour',
    price: 1000,
    image: '/services/facial.jpg',
    color: 'from-[#A8DF8E] to-[#F0FFDF]',
  },
  {
    id: 6,
    name: 'Facial (Luxury)',
    category: 'Skincare',
    description: 'Advanced with serums & masks',
    duration: '1 hour',
    price: 2000,
    image: '/services/facial.jpg',
    color: 'from-[#ABE7B2] to-[#ECF4E8]',
  },
  {
    id: 7,
    name: 'Chemical Peel',
    category: 'Skincare',
    description: 'Deep exfoliation treatment',
    duration: '1 hour',
    price: 1200,
    image: '/services/chemical-peel.jpg',
    color: 'from-[#CBF3BB] to-[#F0FFDF]',
  },
  {
    id: 8,
    name: 'Manicure',
    category: 'Nails',
    description: 'Hand & nail care',
    duration: '1 hour',
    price: 600,
    image: '/services/manicure.jpg',
    color: 'from-[#FFAAB8] to-[#FFD8DF]',
  },
  {
    id: 9,
    name: 'Pedicure',
    category: 'Nails',
    description: 'Foot & nail care',
    duration: '1 hour',
    price: 700,
    image: '/services/pedicure.jpg',
    color: 'from-[#FFD8DF] to-[#FFAAB8]',
  },
  {
    id: 10,
    name: 'Nail Extensions',
    category: 'Nails',
    description: 'Gel/acrylic extensions',
    duration: '1 hour',
    price: 1500,
    image: '/services/nail-extensions.jpg',
    color: 'from-[#FFAAB8] to-[#93BFC7]',
  },
  {
    id: 11,
    name: 'Makeup Application',
    category: 'Makeup',
    description: 'Daily/Party makeup',
    duration: '1 hour',
    price: 1500,
    image: '/services/makeup.jpg',
    color: 'from-[#FFAAB8] to-[#A8DF8E]',
  },
  {
    id: 12,
    name: 'Bridal Makeup',
    category: 'Makeup',
    description: 'Full bridal package',
    duration: '1 hour',
    price: 3000,
    image: '/services/bridal-makeup.jpg',
    color: 'from-[#FFD8DF] to-[#CBF3BB]',
  },
  {
    id: 13,
    name: 'Body Waxing',
    category: 'Waxing',
    description: 'Legs, arms, underarms',
    duration: '1 hour',
    price: 600,
    image: '/services/waxing.jpg',
    color: 'from-[#A8DF8E] to-[#93BFC7]',
  },
  {
    id: 14,
    name: 'Facial Waxing',
    category: 'Waxing',
    description: 'Eyebrows, upper lip, chin',
    duration: '1 hour',
    price: 400,
    image: '/services/eyebrow-waxing.jpg',
    color: 'from-[#93BFC7] to-[#ABE7B2]',
  },
];

const CATEGORIES = ['All', 'Hair', 'Skincare', 'Nails', 'Makeup', 'Waxing'];

export default function ServicesSection({
  onBookClick,
  user,
}: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'name'>(
    'price-low'
  );

  const filteredServices = useMemo(() => {
    let filtered =
      selectedCategory === 'All'
        ? SERVICES
        : SERVICES.filter((s) => s.category === selectedCategory);

    // Sort
    filtered = filtered.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <section id="services-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-[#F0FFDF]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] bg-clip-text text-transparent">
            Our Premium Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our full range of beauty and wellness services, carefully
            curated to enhance your natural beauty.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <Badge
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer px-6 py-2 text-base font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white shadow-lg'
                  : 'bg-[#ECF4E8] text-gray-700 hover:bg-[#CBF3BB]'
              }`}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex justify-end mb-8">
          <div className="relative inline-block">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as 'price-low' | 'price-high' | 'name'
                )
              }
              className="appearance-none pl-4 pr-10 py-2 rounded-lg border-2 border-[#ABE7B2] bg-white text-gray-700 font-medium focus:outline-none focus:border-[#A8DF8E] cursor-pointer"
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
            <ChevronDown
              size={20}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-[#A8DF8E]"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={() => onBookClick(service)}
            />
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No services found</p>
          </div>
        )}
      </div>
    </section>
  );
}
