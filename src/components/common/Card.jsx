import React from 'react';

const Card = ({ children, className = '', glass = false }) => {
  return (
    <div className={`rounded-2xl border border-slate-800 overflow-hidden ${glass ? 'bg-slate-900/40 backdrop-blur-xl' : 'bg-slate-900'} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
