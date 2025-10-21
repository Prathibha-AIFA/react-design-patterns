import React from 'react';

const Button = ({ onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: '0.5rem 1rem',
      background: '#007bff',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      marginTop: '0.5rem'
    }}
  >
    {children}
  </button>
);

export default Button;
