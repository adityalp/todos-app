'use client';

export default function Input({ label, error, className = '', rightSlot, ...props }) {
  return (
    <div className="flex w-full flex-col gap-1">
      {label ? (
        <label className="text-sm font-medium text-gray-700" htmlFor={props.id || props.name}>
          {label}
        </label>
      ) : null}

      <div className="relative">
        <input
          className={`w-full rounded border px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 ${
            error ? 'border-red-400 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          } ${className}`.trim()}
          {...props}
        />

        {rightSlot ? (
          <div className="absolute inset-y-0 right-2 flex items-center">{rightSlot}</div>
        ) : null}
      </div>

      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
