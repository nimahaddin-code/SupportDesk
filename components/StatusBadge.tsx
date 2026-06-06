const statusStyles: Record<string, string> = {
  OPEN: "bg-blue-50 text-blue-700",
  IN_PROGRESS: "bg-amber-50 text-amber-700",
  WAITING_CUSTOMER: "bg-purple-50 text-purple-700",
  RESOLVED: "bg-emerald-50 text-emerald-700",
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-sky-50 text-sky-700",
  HIGH: "bg-orange-50 text-orange-700",
  URGENT: "bg-rose-50 text-rose-700"
};

export function StatusBadge({ value }: { value: string }) {
  return (
    <span className={`badge ${statusStyles[value] ?? "bg-slate-100 text-slate-700"}`}>
      {value.replaceAll("_", " ")}
    </span>
  );
}
