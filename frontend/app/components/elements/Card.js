'use client';

export default function Card({ children, className = '', ...props }) {
  return (
    <section className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${className}`.trim()} {...props}>
      {children}
    </section>
  );
}
