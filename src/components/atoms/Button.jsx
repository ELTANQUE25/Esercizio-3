import React from 'react';

export default function Button({ children, onClick, type = "button", className = "" }) {
  const btnClass = "button"; 

  return (
    <button type={type} onClick={onClick} className={`${btnClass} ${className}`}>
      {children}
    </button>
  );
}