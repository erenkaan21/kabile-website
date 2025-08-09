import React from 'react';
import MiniRestoranCard from './MiniRestoranCard';
import { usePuzzleStore } from '../store/puzzleStore';

const tiles = [
  {
    color: 'linear-gradient(135deg, #F7C873 0%, #F5A623 100%)',
    logo: '/nanaka.webp',
    name: 'Nanaka',
    description: 'Modern Asya mutfağı ve sushi bar.',
  },
  {
    color: 'linear-gradient(135deg, #F9E7D2 0%, #F7B267 100%)',
    logo: '/pizza manitu.webp',
    name: 'Pizza Manitu',
    description: 'Belçika usulü patates ve atıştırmalıklar.',
  },
  {
    color: 'linear-gradient(135deg, #E6E6E6 0%, #B0B0B0 100%)',
    logo: '/austin.webp',
    name: 'Austin',
    description: 'Amerikan burger ve steak house.',
  },
  {
    color: 'linear-gradient(135deg, #F6D6D6 0%, #E96A6A 100%)',
    logo: '/delikantin.webp',
    name: 'Delikantin',
    description: 'Gurme sandviçler ve kahvaltı.',
  },
  {
    color: 'linear-gradient(135deg, #F9E6F2 0%, #E67EB1 100%)',
    logo: '/sugarmom.webp',
    name: 'SugarMom',
    description: 'Tatlılar ve pastane ürünleri.',
  },
];

const PuzzleGrid: React.FC = () => {
  const { expandedIndex, setExpandedIndex } = usePuzzleStore();

  return (
    <div className="w-full max-w-6xl mx-auto py-24">
      <div className="grid grid-cols-3 grid-rows-2 gap-8 min-h-[520px]">
        {tiles.map((tile, i) => (
          <div
            key={tile.name}
            className={
              i === 2
                ? 'col-span-1 row-span-2 flex items-center justify-center'
                : 'col-span-1 row-span-1 flex items-center justify-center'
            }
          >
            <MiniRestoranCard href={`/restaurants/${tile.name.toLowerCase().replace(/ /g, '-')}`}>
              <img src={tile.logo} alt={tile.name + ' logo'} className="w-20 h-20 rounded-xl mb-2 object-cover" />
              <div className="font-bold text-lg text-orange-700">{tile.name}</div>
              <div className="text-gray-600 text-sm text-center">{tile.description}</div>
            </MiniRestoranCard>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PuzzleGrid; 