import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export default function Button({ className, variant = "primary", ...props }: Props) {
  return (
    <button
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-medium transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60",
        variant === "primary" && "stepwise-gradient text-white",
        variant === "secondary" && "bg-violet-100 text-violet-800",
        variant === "ghost" && "border border-violet-200 bg-white text-violet-700",
        variant === "danger" && "bg-red-600 text-white",
        className,
      )}
      {...props}
    />
  );
}
