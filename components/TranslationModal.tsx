
import React, { useState, useEffect, useCallback } from 'react';
import { translateText } from '../services/geminiService';
import { LANGUAGES } from '../constants';

interface TranslationModalProps {
  textToTranslate: string;
  onClose: () => void;
}

export const TranslationModal: React.FC<TranslationModalProps> = ({ textToTranslate, onClose }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [translatedText, setTranslatedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [languageInput, setLanguageInput] = useState('');

  useEffect(() => {
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
      setSelectedLanguage(savedLang);
    }
  }, []);

  const handleTranslate = useCallback(async () => {
    if (!selectedLanguage) return;

    setIsLoading(true);
    setError(null);
    setTranslatedText('');
    try {
      const result = await translateText(textToTranslate, selectedLanguage);
      setTranslatedText(result);
    } catch (err) {
      setError('Traduzione fallita. Riprova più tardi.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedLanguage, textToTranslate]);

  useEffect(() => {
    if (selectedLanguage) {
      handleTranslate();
    }
  }, [selectedLanguage, handleTranslate]);

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
    setLanguageInput(lang);
  };
  
  const filteredLanguages = languageInput 
    ? LANGUAGES.filter(lang => lang.toLowerCase().includes(languageInput.toLowerCase())) 
    : LANGUAGES.slice(0, 5);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-stone-800">Traduci Testo</h2>
          <button onClick={onClose} className="text-stone-500 hover:text-stone-800">&times;</button>
        </div>
        
        {!selectedLanguage ? (
          <div className="p-6">
            <label htmlFor="language-input" className="block text-sm font-medium text-stone-700 mb-2">
              Seleziona o digita una lingua:
            </label>
            <input
              id="language-input"
              type="text"
              list="languages"
              value={languageInput}
              onChange={(e) => setLanguageInput(e.target.value)}
              onBlur={(e) => {
                 if(LANGUAGES.map(l => l.toLowerCase()).includes(e.target.value.toLowerCase())){
                     handleLanguageSelect(e.target.value);
                 }
              }}
              className="w-full p-2 border border-stone-300 rounded-md"
              placeholder="Es. English"
            />
            <datalist id="languages">
              {LANGUAGES.map(lang => <option key={lang} value={lang} />)}
            </datalist>
            <div className="mt-4 space-y-2">
              {filteredLanguages.map(lang => (
                <button
                  key={lang}
                  onClick={() => handleLanguageSelect(lang)}
                  className="w-full text-left p-2 rounded-md hover:bg-amber-100"
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 flex-grow overflow-y-auto">
            <div className="mb-4">
              <button onClick={() => setSelectedLanguage(null)} className="text-sm text-sky-600 hover:underline">
                &larr; Cambia lingua ({selectedLanguage})
              </button>
            </div>
            {isLoading && <p className="text-center text-stone-600">Traduzione in corso...</p>}
            {error && <p className="text-center text-red-600">{error}</p>}
            {translatedText && <p className="text-stone-800 whitespace-pre-line">{translatedText}</p>}
          </div>
        )}
      </div>
    </div>
  );
};
