import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="text-sm font-medium text-slate-400 ml-1">
          {label}
        </label>
      )}
      <input
        className={`w-full bg-slate-900/50 border border-slate-800/50 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all ${className}`}
        {...props}
      />
      {error && <p className="text-[10px] font-bold text-red-500 ml-1 uppercase tracking-wider">{error}</p>}
    </div>
  );
};

export default Input;
