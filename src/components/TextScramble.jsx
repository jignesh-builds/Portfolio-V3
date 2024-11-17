/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
// const chars = '&#*+%?£@§$';


const TextScramble = () => {
  const [display, setDisplay] = useState('');
  const finalText = 'Jignesh';
  // const chars = '!<>-_\\/[]{}—=+*^?#________';
  // const chars = '&#*+%?£@§$';
  // const chars = '4a69676e657368';
  const chars = '&#*+%?£@§$€£¥₣₹';
  // const chars = '§$€£¥₣₹';


  useEffect(() => {
    let timeout;
    let currentIndex = 0;
    let iteration = 0;
    let interval = null;

    const scramble = () => {
      if (currentIndex <= finalText.length) {
        setDisplay(prev => {
          const scrambled = [...finalText]
            .map((char, index) => {
              if (index < currentIndex) {
                return finalText[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
          return scrambled;
        });

        if (iteration >= 4) {
          currentIndex++;
          iteration = 0;
        }
        iteration++;
      } else {
        clearInterval(interval);
      }
    };

    // Start the animation
    interval = setInterval(scramble, 30);

    // Cleanup
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [finalText]);

  return (
    <span className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold">
      {display}
    </span>
  );
};


export default TextScramble;