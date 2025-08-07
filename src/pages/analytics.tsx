import React, { useEffect, useState } from 'react';
import Navigation from '../components/Navigation';

interface Analytics {
  dailyCovers: number;
  peakHours: string[];
  averageDiningTime: number;
  totalReservations: number;
  availableTables: number;
}

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState<Analytics>({
    dailyCovers: 0,
    peakHours: [],
    averageDiningTime: 0,
    totalReservations: 0,
    availableTables: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Загружаем данные для аналитики
    Promise.all([
      fetch('/api/tables').then(res => res.json()),
      fetch('/api/reservations').then(res => res.json()),
    ]).then(([tables, reservations]) => {
      const availableTables = tables.filter((t: any) => t.status === 'available').length;
      const totalReservations = reservations.length;
      
      // Простая аналитика
      const dailyCovers = totalReservations * 2.5; // Примерное количество гостей
      const peakHours = ['12:00', '13:00', '19:00', '20:00']; // Пиковые часы
      const averageDiningTime = 90; // Среднее время в минутах

      setAnalytics({
        dailyCovers,
        peakHours,
        averageDiningTime,
        totalReservations,
        availableTables,
      });
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="p-8 flex items-center justify-center">Загрузка аналитики...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8 text-center">Аналитика ресторана</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Дневные covers</h3>
              <p className="text-3xl font-bold text-blue-600">{analytics.dailyCovers}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Всего бронирований</h3>
              <p className="text-3xl font-bold text-green-600">{analytics.totalReservations}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Свободных столов</h3>
              <p className="text-3xl font-bold text-orange-600">{analytics.availableTables}</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-2">Среднее время обеда</h3>
              <p className="text-3xl font-bold text-purple-600">{analytics.averageDiningTime} мин</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow md:col-span-2 lg:col-span-1">
              <h3 className="text-lg font-semibold mb-2">Пиковые часы</h3>
              <div className="flex flex-wrap gap-2">
                {analytics.peakHours.map((hour, index) => (
                  <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded">
                    {hour}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage; 