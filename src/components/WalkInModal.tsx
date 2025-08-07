import React, { useState } from 'react';

interface WalkInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSeated: () => void;
}

const WalkInModal: React.FC<WalkInModalProps> = ({ isOpen, onClose, onSeated }) => {
  const [name, setName] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [tables, setTables] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      fetch('/api/tables')
        .then(res => res.json())
        .then(data => setTables(data.filter((t: any) => t.status === 'available')));
    }
  }, [isOpen]);

  const handleSeat = async () => {
    if (!name || !selectedTable) return;
    
    setLoading(true);
    // Обновляем статус стола на "occupied"
    const updatedTables = tables.map(t => 
      t.id === selectedTable ? { ...t, status: 'occupied' } : t
    );
    
    await fetch('/api/tables', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTables),
    });
    
    setLoading(false);
    onSeated();
    onClose();
    setName('');
    setPartySize(2);
    setSelectedTable(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
        <h2 className="text-xl font-bold mb-4">Быстрый приём гостей</h2>
        
        <div className="mb-4">
          <label className="block mb-1">Имя гостя*</label>
          <input
            type="text"
            className="border rounded px-3 py-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block mb-1">Количество гостей*</label>
          <input
            type="number"
            min="1"
            max="20"
            className="border rounded px-3 py-2 w-full"
            value={partySize}
            onChange={(e) => setPartySize(Number(e.target.value))}
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block mb-1">Выберите стол*</label>
          <select
            className="border rounded px-3 py-2 w-full"
            value={selectedTable || ''}
            onChange={(e) => setSelectedTable(Number(e.target.value))}
            required
          >
            <option value="">Выберите стол</option>
            {tables.map(table => (
              <option key={table.id} value={table.id}>
                {table.name} ({table.seats} мест)
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleSeat}
            disabled={!name || !selectedTable || loading}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-300"
          >
            {loading ? 'Размещаем...' : 'Разместить гостей'}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalkInModal; 