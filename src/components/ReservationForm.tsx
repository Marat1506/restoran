import React, { useState } from 'react';

interface ReservationFormProps {
  onCreated?: () => void;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ onCreated }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    if (!name || !phone || !date || !time) {
      setError('Пожалуйста, заполните все обязательные поля.');
      setLoading(false);
      return;
    }
    const reservation = {
      id: Date.now().toString(),
      name,
      phone,
      partySize,
      date,
      time,
      specialRequests,
    };
    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reservation),
    });
    if (res.ok) {
      setSuccess(true);
      setName('');
      setPhone('');
      setPartySize(2);
      setDate('');
      setTime('');
      setSpecialRequests('');
      if (onCreated) onCreated();
    } else {
      setError('Ошибка при создании бронирования.');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white p-6 rounded shadow mb-8">
      <h2 className="text-lg font-semibold mb-4">Новое бронирование</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">Бронирование успешно создано!</div>}
      <div className="mb-2">
        <label className="block mb-1">Имя*</label>
        <input className="border rounded px-2 py-1 w-full" value={name} onChange={e => setName(e.target.value)} required />
      </div>
      <div className="mb-2">
        <label className="block mb-1">Телефон*</label>
        <input className="border rounded px-2 py-1 w-full" value={phone} onChange={e => setPhone(e.target.value)} required />
      </div>
      <div className="mb-2">
        <label className="block mb-1">Количество гостей*</label>
        <input type="number" min={1} max={20} className="border rounded px-2 py-1 w-full" value={partySize} onChange={e => setPartySize(Number(e.target.value))} required />
      </div>
      <div className="mb-2">
        <label className="block mb-1">Дата*</label>
        <input type="date" className="border rounded px-2 py-1 w-full" value={date} onChange={e => setDate(e.target.value)} required />
      </div>
      <div className="mb-2">
        <label className="block mb-1">Время*</label>
        <input type="time" className="border rounded px-2 py-1 w-full" value={time} onChange={e => setTime(e.target.value)} required />
      </div>
      <div className="mb-2">
        <label className="block mb-1">Особые пожелания</label>
        <input className="border rounded px-2 py-1 w-full" value={specialRequests} onChange={e => setSpecialRequests(e.target.value)} />
      </div>
      <button type="submit" className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
        {loading ? 'Сохраняем...' : 'Создать бронирование'}
      </button>
    </form>
  );
};

export default ReservationForm; 