import React from 'react';

const Checkbox = ({ label, className = '', ...props }) => {
  return (
    <label className={`flex items-center space-x-3 cursor-pointer group ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          className="peer sr-only"
          {...props}
        />
        <div className="w-5 h-5 border-2 border-slate-700 rounded-full bg-slate-900 peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all"></div>
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="4"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>
      {label && <span className="text-xs font-medium text-slate-400 group-hover:text-slate-300 transition-colors">{label}</span>}
    </label>
  );
};

export default Checkbox;
