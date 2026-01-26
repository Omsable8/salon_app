'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';

interface User {
  name: string;
  email: string;
  phone: string;
}

interface Appointment {
  appointment_id: string;
  service_id: string;
  service_name?: string;
  date: string;
  time: string;
  status: string;
  beautician_id?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Edit profile states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormData, setEditFormData] = useState<User>({ name: '', email: '', phone: '' });

  // Reschedule states
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);
  const [rescheduleForm, setRescheduleForm] = useState({ date: '', time: '' });

  // Cancel appointment states
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [cancelAptId, setCancelAptId] = useState<string | null>(null);

  // Fetch user profile and appointments
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch user profile (session is handled automatically by Flask)
        const profileRes = await fetch('/api/user/profile', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include', // Important: Include cookies for session
        });

        if (!profileRes.ok) {
          if (profileRes.status === 401) {
            // Not authenticated, redirect to home
            router.push('/');
            return;
          }
          throw new Error('Failed to fetch profile');
        }

        const profileData = await profileRes.json();
        setUser(profileData.user || profileData);
        setEditFormData(profileData.user || profileData);

        // Fetch appointments
        const appointmentsRes = await fetch('/api/appointments', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include', // Important: Include cookies for session
        });

        if (appointmentsRes.ok) {
          const appointmentsData = await appointmentsRes.json();
          setAppointments(appointmentsData.appointments || appointmentsData);
        }

        setError('');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  // Handle profile update
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editFormData),
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to update profile');

      setUser(editFormData);
      setIsEditingProfile(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
    }
  };

  // Handle reschedule
  const handleRescheduleClick = (apt: Appointment) => {
    setSelectedApt(apt);
    setRescheduleForm({ date: apt.date, time: apt.time });
    setIsRescheduleOpen(true);
  };

  const submitReschedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApt) return;

    try {
      const res = await fetch(`/api/appointments/${selectedApt.appointment_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: rescheduleForm.date,
          time: rescheduleForm.time,
        }),
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to reschedule appointment');

      // Refresh appointments
      const appointmentsRes = await fetch('/api/appointments', {
        credentials: 'include',
      });
      const appointmentsData = await appointmentsRes.json();
      setAppointments(appointmentsData.appointments || appointmentsData);

      setIsRescheduleOpen(false);
      setSelectedApt(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reschedule');
    }
  };

  // Handle cancel appointment
  const handleCancelClick = (aptId: string) => {
    setCancelAptId(aptId);
    setIsCancelOpen(true);
  };

  const submitCancel = async () => {
    if (!cancelAptId) return;

    try {
      const res = await fetch(`/api/appointments/${cancelAptId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to cancel appointment');

      setAppointments(appointments.filter(apt => apt.appointment_id !== cancelAptId));
      setIsCancelOpen(false);
      setCancelAptId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to cancel appointment');
    }
  };

  // Separate current and past appointments
  const now = new Date();
  const currentAppointments = appointments.filter(
    apt => new Date(`${apt.date}T${apt.time}`) >= now && apt.status !== 'cancelled'
  );
  const pastAppointments = appointments.filter(
    apt => new Date(`${apt.date}T${apt.time}`) < now || apt.status === 'cancelled'
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#ECF4E8] via-white to-[#F0FFDF]">
        <Header user={user} onAuthClick={() => {}} onLogout={() => {}} />
        <div className="flex items-center justify-center h-96">
          <p className="text-lg text-gray-600">Loading profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#ECF4E8] via-white to-[#F0FFDF]">
      <Header user={user} onAuthClick={() => {}} onLogout={() => router.push('/')} />

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {user && (
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details">User Details</TabsTrigger>
              <TabsTrigger value="appointments">Appointments</TabsTrigger>
            </TabsList>

            {/* USER DETAILS TAB */}
            <TabsContent value="details">
              <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                  <CardTitle>Your Details</CardTitle>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                  >
                    {isEditingProfile ? 'Cancel' : 'Edit'}
                  </Button>
                </CardHeader>
                <CardContent>
                  {!isEditingProfile ? (
                    <div className="space-y-4">
                      <div>
                        <Label className="font-semibold">Name</Label>
                        <p className="text-lg">{user.name}</p>
                      </div>
                      <div>
                        <Label className="font-semibold">Email</Label>
                        <p className="text-lg">{user.email}</p>
                      </div>
                      <div>
                        <Label className="font-semibold">Phone</Label>
                        <p className="text-lg">{user.phone}</p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={editFormData.name}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, name: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editFormData.email}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, email: e.target.value })
                          }
                          required
                          disabled
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={editFormData.phone}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, phone: e.target.value })
                          }
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        Save Changes
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* APPOINTMENTS TAB */}
            <TabsContent value="appointments" className="space-y-6">
              {/* CURRENT APPOINTMENTS */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                </CardHeader>
                <CardContent>
                  {currentAppointments.length === 0 ? (
                    <p className="text-gray-500">No upcoming appointments</p>
                  ) : (
                    <div className="space-y-4">
                      {currentAppointments.map((apt) => (
                        <div
                          key={apt.appointment_id}
                          className="flex justify-between items-start p-4 border rounded-lg bg-gray-50"
                        >
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">
                              {apt.service?.name || `Service ${apt.service_id}`}
                            </h3>
                            <p className="text-sm text-gray-600">
                              📅 {new Date(apt.date).toLocaleDateString()} at {apt.time}
                            </p>
                            <p className="text-sm text-gray-600">
                              Status:{' '}
                              <span className="font-medium capitalize text-green-600">
                                {apt.status}
                              </span>
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRescheduleClick(apt)}
                            >
                              Reschedule
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleCancelClick(apt.appointment_id)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* PAST APPOINTMENTS */}
              <Card>
                <CardHeader>
                  <CardTitle>Past Appointments</CardTitle>
                </CardHeader>
                <CardContent>
                  {pastAppointments.length === 0 ? (
                    <p className="text-gray-500">No past appointments</p>
                  ) : (
                    <div className="space-y-4">
                      {pastAppointments.map((apt) => (
                        <div
                          key={apt.appointment_id}
                          className="p-4 border rounded-lg bg-gray-50 opacity-75"
                        >
                          <h3 className="font-semibold text-lg">
                            {apt.service?.name || `Service ${apt.service_id}`}
                          </h3>
                          <p className="text-sm text-gray-600">
                            📅 {new Date(apt.date).toLocaleDateString()} at {apt.time}
                          </p>
                          <p className="text-sm text-gray-600">
                            Status:{' '}
                            <span className="font-medium capitalize text-gray-600">
                              {apt.status}
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* RESCHEDULE DIALOG */}
      <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
          </DialogHeader>
          {selectedApt && (
            <form onSubmit={submitReschedule} className="space-y-4">
              <div>
                <Label htmlFor="reschedule-date">Date</Label>
                <Input
                  id="reschedule-date"
                  type="date"
                  value={rescheduleForm.date}
                  onChange={(e) =>
                    setRescheduleForm({ ...rescheduleForm, date: e.target.value })
                  }
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div>
                <Label htmlFor="reschedule-time">Time</Label>
                <Input
                  id="reschedule-time"
                  type="time"
                  value={rescheduleForm.time}
                  onChange={(e) =>
                    setRescheduleForm({ ...rescheduleForm, time: e.target.value })
                  }
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Confirm Reschedule
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* CANCEL CONFIRMATION DIALOG */}
      <AlertDialog open={isCancelOpen} onOpenChange={setIsCancelOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Appointment?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this appointment? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-4">
            <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
            <AlertDialogAction onClick={submitCancel} className="bg-red-600 hover:bg-red-700">
              Cancel Appointment
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}