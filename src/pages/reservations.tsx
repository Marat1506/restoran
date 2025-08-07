import React, { useState } from 'react';
import ReservationForm from '../components/ReservationForm';
import ReservationList from '../components/ReservationList';
import Navigation from '../components/Navigation';

const ReservationsPage = () => {
  const [refresh, setRefresh] = useState(false);
  const handleCreated = () => setRefresh(r => !r);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="p-8 flex flex-col items-center">
        <h1 className="text-2xl font-bold mb-8">Бронирования</h1>
        <ReservationForm onCreated={handleCreated} />
        <ReservationList key={refresh ? '1' : '0'} />
      </div>
    </div>
  );
};

export default ReservationsPage; 