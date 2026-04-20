import { cn } from "@/lib/utils";

export default function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-xl border border-violet-200 bg-white p-3 text-sm outline-none focus:border-violet-500",
        props.className,
      )}
    />
  );
}
