
import React from 'react';
import type { Page, Option, Esito } from '../types';
import { AsciiArt } from './AsciiArt';

interface GamePageProps {
  pageData: Page;
  onOptionClick: (option: Option) => void;
  onRestart: () => void;
  completedSideQuests: Set<string>;
  esito: Esito | null;
}

const getScoreMessage = (score: number): string => {
    // This is a simple placeholder. The actual logic would be in App.tsx based on total possible score.
    // For this implementation, the message is part of the final page text.
    if (score > 5) return "Hai un'intelligenza legnosa superiore! Sei un vero intenditore!";
    if (score > 2) return "Te la sei cavata egregiamente! La Regina è fiera di te.";
    if (score >= 0) return "Un risultato onorevole! Hai ancora qualche tarlo da scacciare, ma sei sulla buona strada.";
    return "Forse il legno non è il tuo forte, ma il coraggio non ti manca! Riprova!";
}

export const GamePage: React.FC<GamePageProps> = ({ pageData, onOptionClick, onRestart, completedSideQuests, esito }) => {
  const isEndPage = pageData.options.some(opt => opt.nextPageId === 'START');

  const handleOption = (option: Option) => {
    if (option.nextPageId === 'START') {
      onRestart();
    } else {
      onOptionClick(option);
    }
  };

  return (
    <div className="w-full max-w-4xl bg-white/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-amber-900/10 p-6 sm:p-8 lg:p-10 border border-amber-200/50">
      <div className="h-48 md:h-64 flex items-center justify-center bg-amber-100 rounded-lg mb-6 overflow-hidden border border-amber-200" id="placeHolderContainerText">
        <AsciiArt art={pageData.asciiArt} />
      </div>

      {esito && (
        <div className={`mb-4 p-3 rounded-lg text-center font-bold ${esito.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <h3 className="text-lg font-bold mb-1">Esito</h3>
          <p>{esito.message}</p>
        </div>
      )}
      
      <h1 className="text-3xl sm:text-4xl font-bold text-amber-900 mb-4 text-center">{pageData.title}</h1>
      <p className="text-stone-700 text-lg leading-relaxed mb-8 text-center whitespace-pre-line">{pageData.text}</p>
      
      {isEndPage && (
          <div className="my-6 p-4 bg-yellow-100 border border-yellow-300 rounded-lg text-center">
              <h3 className="text-xl font-bold text-yellow-800">Missione Conclusa!</h3>
              {/* Note: The score is in the Header. This is just a final message. */}
          </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {pageData.options.map((option, index) => {
          const isSideQuestDone = option.isSideQuest && completedSideQuests.has(option.nextPageId);
          const isDisabled = pageData.questType === 'SIDE' && completedSideQuests.has(pageData.title); // A better check might be needed. Let's stick with the side quest page ID.
          
          let buttonClass = "w-full text-left p-4 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 font-semibold";
          if (option.isMainQuest) {
            buttonClass += " bg-amber-200 hover:bg-amber-300 text-amber-900 focus:ring-amber-500";
          } else if (option.isSideQuest) {
            if (completedSideQuests.has(option.nextPageId)) {
               buttonClass += " bg-stone-200 text-stone-500 cursor-not-allowed line-through";
            } else {
               buttonClass += " bg-stone-300 hover:bg-stone-400 text-stone-800 focus:ring-stone-500";
            }
          } else {
            buttonClass += " bg-amber-600 hover:bg-amber-700 text-white focus:ring-amber-800";
          }

          return (
            <button
              key={index}
              onClick={() => handleOption(option)}
              disabled={completedSideQuests.has(option.nextPageId)}
              className={buttonClass}
            >
              {option.text}
            </button>
          );
        })}
      </div>
    </div>
  );
};
