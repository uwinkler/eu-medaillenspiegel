import React from 'react';

const snowflakeChars = ['❄', '❅', '❆', '✦', '•'];

function generateSnowflakes(count = 50) {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    const char = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];
    const style = {
      left: `${Math.random() * 100}%`,
      fontSize: `${0.4 + Math.random() * 1.2}rem`,
      animationDuration: `${8 + Math.random() * 15}s`,
      animationDelay: `${-Math.random() * 20}s`,
      opacity: 0.1 + Math.random() * 0.5,
    };
    flakes.push(
      <span key={i} className="snowflake" style={style}>
        {char}
      </span>
    );
  }
  return flakes;
}

export default function Snowfall() {
  const flakes = React.useMemo(() => generateSnowflakes(45), []);
  return <div className="snowfall">{flakes}</div>;
}
