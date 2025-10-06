
import React, { useState, useCallback, useMemo } from 'react';
import { GamePage } from './components/GamePage';
import { Header } from './components/Header';
import { FloatingActionButton } from './components/FloatingActionButton';
import { GAME_DATA, START_PAGE_ID } from './constants';
import type { GameState, Page, Option, Esito } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentPageId: START_PAGE_ID,
    score: 0,
    completedSideQuests: new Set(),
    previousPageId: null,
    esito: null,
  });

  const handleOptionClick = useCallback((option: Option) => {
    setGameState(prev => {
      const currentPage = GAME_DATA[prev.currentPageId];
      let newScore = prev.score;
      let newEsito: Esito | null = null;
      
      if (option.scoreChange) {
        newScore += option.scoreChange;
        newEsito = {
          success: option.scoreChange > 0,
          message: option.scoreChange > 0 
            ? "Risposta esatta! Che astuzia da termite!" 
            : "Oh no, risposta sbagliata! Ma non preoccuparti, anche le termiti più sagge a volte sbagliano galleria.",
        };
      }

      const newCompletedSideQuests = new Set(prev.completedSideQuests);
      if (currentPage.questType === 'SIDE') {
        newCompletedSideQuests.add(prev.currentPageId);
      }
      
      const isMainQuestFail = currentPage.questType === 'MAIN' && (option.scoreChange || 0) < 1;
      const nextPageId = isMainQuestFail ? prev.currentPageId : option.nextPageId;

      return {
        ...prev,
        score: newScore,
        currentPageId: nextPageId,
        completedSideQuests: newCompletedSideQuests,
        previousPageId: prev.currentPageId,
        esito: newEsito,
      };
    });
  }, []);

  const handleRestart = useCallback(() => {
    setGameState({
      currentPageId: START_PAGE_ID,
      score: 0,
      completedSideQuests: new Set(),
      previousPageId: null,
      esito: null,
    });
  }, []);

  const currentPageData: Page = useMemo(() => GAME_DATA[gameState.currentPageId], [gameState.currentPageId]);

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800 font-serif flex flex-col antialiased">
      <Header score={gameState.score} />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex items-center justify-center">
        <GamePage
          pageData={currentPageData}
          onOptionClick={handleOptionClick}
          onRestart={handleRestart}
          completedSideQuests={gameState.completedSideQuests}
          esito={gameState.esito}
        />
      </main>
      <FloatingActionButton pageText={`${currentPageData.title}\n\n${currentPageData.text}`} />
    </div>
  );
};

export default App;
