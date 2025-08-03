import React from 'react';

const Button = ({ label, onClick }) => {
  return (
    <button
      onClick={() => onClick(label)}
      style={{
        width: '60px',
        height: '60px',
        margin: '5px',
        fontSize: '1.5rem',
        borderRadius: '10px',
        border: 'none',
        backgroundColor: '#444',
        color: 'white',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
};

export default Button;
