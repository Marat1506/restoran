import React from 'react';
import Link from 'next/link';

const Navigation = () => {
  return (
    <nav className="bg-white shadow-lg mb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex space-x-8">
            <Link href="/" className="text-gray-800 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
              Главная
            </Link>
            <Link href="/reservations" className="text-gray-800 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
              Бронирования
            </Link>
            <Link href="/analytics" className="text-gray-800 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
              Аналитика
            </Link>
          </div>
          <div className="text-xl font-bold text-gray-800">
            Ресторан
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 