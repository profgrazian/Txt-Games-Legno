
import React from 'react';

interface AsciiArtProps {
  art: string;
}

export const AsciiArt: React.FC<AsciiArtProps> = ({ art }) => {
  return (
    <pre
      className="text-xs sm:text-sm md:text-base leading-tight font-mono text-center"
      dangerouslySetInnerHTML={{ __html: art }}
    />
  );
};
