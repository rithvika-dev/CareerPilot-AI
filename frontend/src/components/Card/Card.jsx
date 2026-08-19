import React from 'react';

export default function Card({ 
  children, 
  className = '', 
  featured = false, 
  ...props 
}) {
  return (
    <div 
      className={`glass-panel card ${featured ? 'card-featured' : ''} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
}
