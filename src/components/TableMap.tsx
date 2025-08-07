import React, { useEffect, useState } from 'react';
import WalkInModal from './WalkInModal';

interface Table {
  id: number;
  name: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved';
}

const statusColors: Record<Table['status'], string> = {
  available: 'green',
  occupied: 'red',
  reserved: 'orange',
};

const TableMap = () => {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWalkInModal, setShowWalkInModal] = useState(false);

  const fetchTables = () => {
    fetch('/api/tables')
      .then((res) => res.json())
      .then((data) => {
        setTables(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const handleWalkInSeated = () => {
    fetchTables(); // Обновляем план зала после размещения гостей
  };

  if (loading) return <div>Загрузка...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">План зала</h2>
        <button
          onClick={() => setShowWalkInModal(true)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Быстрый приём гостей
        </button>
      </div>
      
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {tables.map((table) => (
          <div
            key={table.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: 8,
              padding: 16,
              minWidth: 100,
              background: statusColors[table.status],
              color: '#fff',
              textAlign: 'center',
            }}
          >
            <div>{table.name}</div>
            <div>Мест: {table.seats}</div>
            <div>Статус: {table.status}</div>
          </div>
        ))}
      </div>

      <WalkInModal
        isOpen={showWalkInModal}
        onClose={() => setShowWalkInModal(false)}
        onSeated={handleWalkInSeated}
      />
    </div>
  );
};

export default TableMap; 