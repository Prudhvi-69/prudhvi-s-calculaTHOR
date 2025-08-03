import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';

const Calculator = () => {
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    if (value === 'C') {
      setInput('');
    } else if (value === '=') {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput('Error');
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    '7', '8', '9', '4',
    '5', '6', '1', '2',
    '3', '/', '*', '0',
    '-', '+', '=', '.',
    'C'
  ];

  return (
    <div style={{
      width: '270px',
      margin: '50px auto',
      padding: '20px',
      borderRadius: '15px',
      background: '#333',
      boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
    }}>
      <Display value={input} />
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {buttons.map((btn, index) => (
          <Button key={index} label={btn} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
};

export default Calculator;
