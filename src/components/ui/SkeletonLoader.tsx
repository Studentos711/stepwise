export default function SkeletonLoader({ className = "h-4 w-full" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-violet-100 ${className}`} />;
}
