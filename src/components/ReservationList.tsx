import React, { useEffect, useState } from 'react';

interface Reservation {
  id: string;
  name: string;
  phone: string;
  partySize: number;
  date: string;
  time: string;
  specialRequests?: string;
}

const ReservationList = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchReservations = () => {
    setLoading(true);
    fetch('/api/reservations')
      .then((res) => res.json())
      .then((data) => {
        setReservations(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Удалить это бронирование?')) return;
    setDeletingId(id);
    await fetch(`/api/reservations?id=${id}`, { method: 'DELETE' });
    setDeletingId(null);
    fetchReservations();
  };

  if (loading) return <div>Загрузка...</div>;

  if (reservations.length === 0) return <div>Нет бронирований.</div>;

  return (
    <div className="w-full max-w-2xl">
      <h2 className="text-xl font-semibold mb-4">Список бронирований</h2>
      <ul className="space-y-4">
        {reservations.map((r) => (
          <li key={r.id} className="border rounded p-4 bg-white shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <div><b>Имя:</b> {r.name}</div>
              <div><b>Телефон:</b> {r.phone}</div>
              <div><b>Гостей:</b> {r.partySize}</div>
              <div><b>Дата:</b> {r.date}</div>
              <div><b>Время:</b> {r.time}</div>
              {r.specialRequests && <div><b>Особые пожелания:</b> {r.specialRequests}</div>}
            </div>
            <button
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              onClick={() => handleDelete(r.id)}
              disabled={deletingId === r.id}
            >
              {deletingId === r.id ? 'Удаление...' : 'Удалить'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReservationList; 