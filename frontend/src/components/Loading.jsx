/**
 * Reusable loading spinner indicator.
 *
 * @param {{ message?: string, size?: 'sm' | 'md' | 'lg', inline?: boolean }} props
 */
const Loading = ({ message = 'Loading...', size = 'md', inline = false }) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-9 w-9 border-[3px]',
  };

  if (inline) {
    return (
      <span className="inline-flex items-center gap-2">
        <span
          className={`inline-block animate-spin rounded-full border-current border-t-transparent ${sizeClasses[size]}`}
          aria-hidden="true"
        />
        <span>{message}</span>
      </span>
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-8 text-slate-500"
      role="status"
      aria-live="polite"
    >
      <span
        className={`inline-block animate-spin rounded-full border-blue-600 border-t-transparent ${sizeClasses[size]}`}
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-600">{message}</p>
    </div>
  );
};

export default Loading;
