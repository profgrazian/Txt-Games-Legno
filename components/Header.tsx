
import React from 'react';

interface HeaderProps {
  score: number;
}

export const Header: React.FC<HeaderProps> = ({ score }) => {
  return (
    <header className="w-full p-4 bg-amber-800 text-white shadow-lg sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Le Avventure di Tarlino</h1>
        <div className="text-xl font-bold bg-white text-amber-800 px-4 py-1 rounded-full">
          Punteggio: {score}
        </div>
      </div>
    </header>
  );
};
