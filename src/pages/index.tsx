import TableMap from '../components/TableMap';
import Navigation from '../components/Navigation';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="p-8 flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-8">Управление столами ресторана</h1>
        <TableMap />
      </div>
    </div>
  );
}
