'use client';

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400',
  secondary: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
};

export default function Button({ children, className = '', variant = 'primary', ...props }) {
  return (
    <button
      className={`rounded px-3 py-2 font-medium transition disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
