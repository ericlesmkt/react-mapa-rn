# React Map RN 🗺️

Um componente interativo, responsivo e leve do mapa do **Rio Grande do Norte (RN)** para React e Next.js, feito com SVG e estilizado com Tailwind CSS. Ideal para dashboards, sistemas de inteligência, análise de dados regionais e mapas de calor.

![Exemplo do Mapa](link-para-um-print-do-seu-mapa-aqui.jpg)

## 🚀 Como usar

Copie o arquivo `MapRN.tsx` para a sua pasta de componentes.

```tsx
import MapRN from '@/components/MapRN';

export default function MeuDashboard() {
  const cidadesData = [
    { name: 'Natal', color: '#2563eb', value: 'Capital', details: 'População: 800k+' },
    { name: 'Mossoró', color: '#dc2626', value: 'Oeste Potiguar' },
    { name: 'Goianinha', color: '#16a34a', value: 'Agreste' }
  ];

  return (
    <div className="w-full h-[500px]">
      <MapRN 
        data={cidadesData} 
        onCityClick={(cidade) => alert(`Clicou em ${cidade}`)} 
      />
    </div>
  );
}