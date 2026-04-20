import { cn } from "@/lib/utils";

export default function Card({
  children,
  className,
  elevated = false,
}: {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-4",
        elevated ? "shadow-lg" : "shadow",
        "hover-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}
