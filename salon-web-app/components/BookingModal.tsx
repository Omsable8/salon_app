'use client';

import { useState } from 'react';
import { X, Calendar, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
const API_URL = process.env.NEXT_PUBLIC_API_URL;
interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: any;
  user: any;
}

const TIME_SLOTS = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
];

export default function BookingModal({ isOpen, onClose, service, user }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'booking' | 'success' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://${API_URL}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          service_id: service.id.toString(),
          date: selectedDate,
          time: selectedTime,
        }),
      });

      if (response.ok) {
        setBookingStatus('success');
        setTimeout(() => {
          onClose();
          setBookingStatus(null);
          setSelectedDate('');
          setSelectedTime('');
        }, 2000);
      } else {
        alert('Failed to book appointment');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Error booking appointment');
    } finally {
      setLoading(false);
    }
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  if (!service) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border-2 border-[#ABE7B2]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] bg-clip-text text-transparent">
            Book Appointment
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {bookingStatus === 'success' ? (
            <div className="text-center space-y-4 py-8">
              <CheckCircle className="w-16 h-16 text-[#A8DF8E] mx-auto" />
              <h3 className="text-xl font-bold text-gray-800">Booking Confirmed!</h3>
              <p className="text-gray-600">
                Your appointment for {service.name} has been booked successfully.
              </p>
              <p className="text-sm text-gray-500">
                Date: {selectedDate} at {selectedTime}
              </p>
            </div>
          ) : (
            <>
              {/* Service Summary */}
              <div className="bg-[#ECF4E8] rounded-lg p-4 space-y-2">
                <h4 className="font-semibold text-gray-800">{service.name}</h4>
                <p className="text-sm text-gray-600">{service.description}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration: {service.duration}</span>
                  <span className="font-semibold text-[#A8DF8E]">₹{service.price}</span>
                </div>
              </div>

              {/* Date Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Calendar size={18} className="text-[#93BFC7]" />
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={getMinDate()}
                  max={getMaxDate()}
                  className="w-full px-4 py-2 border-2 border-[#ABE7B2] rounded-lg focus:outline-none focus:border-[#A8DF8E] bg-white"
                />
              </div>

              {/* Time Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Clock size={18} className="text-[#93BFC7]" />
                  Select Time
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-2 px-2 rounded-lg font-medium text-sm transition-all ${
                        selectedTime === time
                          ? 'bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white shadow-md'
                          : 'bg-[#ECF4E8] text-gray-700 hover:bg-[#CBF3BB]'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* User Info */}
              <div className="bg-[#F0FFDF] rounded-lg p-4 text-sm">
                <p className="text-gray-700">
                  <span className="font-medium">Booking for:</span> {user?.name}
                </p>
                <p className="text-gray-600 text-xs mt-1">{user?.email}</p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="flex-1 border-[#ABE7B2] text-gray-700 hover:bg-[#ECF4E8] bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleBook}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-[#A8DF8E] to-[#93BFC7] text-white hover:shadow-lg transition-shadow"
                >
                  {loading ? 'Booking...' : 'Confirm Booking'}
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
