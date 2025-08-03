import React from 'react';

const Display = ({ value }) => {
  return (
    <div style={{
      background: '#222',
      color: '#fff',
      padding: '20px',
      fontSize: '2rem',
      textAlign: 'right',
      borderRadius: '10px',
      marginBottom: '10px'
    }}>
      {value}
    </div>
  );
};

export default Display;
