'use client';

import { useState } from 'react';
import { useDarkMode } from "@/app/components/UseDarkMode";

interface WobbleTextProps {
  text: string;
  className?: string;
}

export default function WobbleText({ text, className = "" }: WobbleTextProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [coloredLetters, setColoredLetters] = useState<Record<number, { color: string }>>({});
  const darkMode = useDarkMode();

  const colors = [
    '#FF8C42', '#F97316', '#FB923C', '#FFA94D',
    '#FFB703', '#FDBA74', '#E67E22', '#FF7A18',
    '#F59E0B', '#FBBF24', '#FF6A00', '#EA580C',
  ];

  const getRandomColor = () => {
    const randomArray = new Uint32Array(1);
    crypto.getRandomValues(randomArray);
    return colors[randomArray[0] % colors.length];
  };

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index);
    const newColor = getRandomColor();
    setColoredLetters((prev) => ({
      ...prev,
      [index]: { color: newColor }
    }));
  };

  const handleMouseLeave = (index: number) => {
    setHoveredIndex(null);
    setTimeout(() => {
      setColoredLetters((prev) => {
        const updated = { ...prev };
        delete updated[index];
        return updated;
      });
    }, 800);
  };

  // ✅ Light mode = normal text (no change)
  if (!darkMode) {
    return <span className={className}>{text}</span>;
  }

  let globalIndex = 0;

  return (
    <span className={`inline ${className}`}>
      {text.split(' ').map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block mr-1">
          {word.split('').map((char) => {
            const index = globalIndex++;
            const hasColor = coloredLetters[index];
            const currentColor = hasColor ? hasColor.color : 'currentColor';

            return (
              <span
                key={index}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={() => handleMouseLeave(index)}
                className="inline-block transition-all duration-300 cursor-pointer"
                style={{
                  color: currentColor,
                  textShadow: hasColor ? `0 0 20px ${currentColor}40` : 'none',
                }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}