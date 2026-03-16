'use client';

import MapRN from '../components/MapRN';

export default function Home() {
  const dadosDeExemplo = [
    { name: 'Natal', color: '#2563eb', hoverColor: '#1d4ed8', value: 'Capital', details: 'População: 800k+' },
    { name: 'Mossoró', color: '#dc2626', value: 'Oeste Potiguar' },
    { name: 'Caicó', color: '#facc15', value: 'Seridó' },
    { name: 'Goianinha', color: '#16a34a', value: 'Agreste' }
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-10 bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Mapa do RN em React</h1>
      
      <div className="w-full max-w-4xl bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <MapRN 
          data={dadosDeExemplo} 
          onCityClick={(cidade) => alert(`Você clicou em: ${cidade}`)}
        />
      </div>
    </main>
  );
}