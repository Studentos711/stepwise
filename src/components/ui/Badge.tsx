import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  a_postuler: "bg-gray-100 text-gray-700",
  envoye: "bg-blue-100 text-blue-700",
  relance: "bg-orange-100 text-orange-700",
  entretien: "bg-green-100 text-green-700",
  accepte: "bg-emerald-200 text-emerald-900",
  refuse: "bg-red-100 text-red-700",
  sans_suite: "bg-slate-200 text-slate-700",
};

export default function Badge({
  status,
  children,
}: {
  status?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-1 text-xs font-medium",
        status ? styles[status] : "bg-violet-100 text-violet-700",
      )}
    >
      {children}
    </span>
  );
}
