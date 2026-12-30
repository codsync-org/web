export default function CircleBackdrop({ children, className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-11 -right-9 h-40 w-40 rounded-full bg-brand/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-7 h-32 w-32 rounded-full bg-success/10"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
