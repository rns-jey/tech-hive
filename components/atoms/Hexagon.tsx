export default function Hexagon({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={`aspect-[1.1547] flex items-center justify-center [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)] ${className}`}
    >
      {children}
    </div>
  );
}
