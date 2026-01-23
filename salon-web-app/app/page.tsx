'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AuthModal from '@/components/AuthModal';
import BookingModal from '@/components/BookingModal';

export default function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  const handleOpenAuth = (login: boolean = true) => {
    setIsLogin(login);
    setShowAuth(true);
  };

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    setShowAuth(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleBookClick = (service: any) => {
    if (!user) {
      handleOpenAuth(true);
    } else {
      setSelectedService(service);
      setShowBooking(true);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#ECF4E8] via-white to-[#F0FFDF]">
      <Header
        user={user}
        onAuthClick={() => handleOpenAuth(true)}
        onLogout={handleLogout}
      />
      {!user ? (
        <>
          <HeroSection onGetStarted={() => handleOpenAuth(false)} />
          <ServicesSection onBookClick={handleBookClick} />
        </>
      ) : (
        <ServicesSection onBookClick={handleBookClick} user={user} />
      )}
      {showAuth && (
        <AuthModal
          isLogin={isLogin}
          onClose={() => setShowAuth(false)}
          onSuccess={handleAuthSuccess}
          onSwitchMode={(login) => setIsLogin(login)}
        />
      )}
      {showBooking && user && (
        <BookingModal
          isOpen={showBooking}
          onClose={() => {
            setShowBooking(false);
            setSelectedService(null);
          }}
          service={selectedService}
          user={user}
        />
      )}
    </main>
  );
}
