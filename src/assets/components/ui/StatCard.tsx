import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
}

export const StatCard = ({ icon: Icon, value, label }: StatCardProps) => {
  return (
    <div className="flex items-center gap-3">
      <Icon className="shrink-0 text-cyan-600" size={46} strokeWidth={1.8} />

      <div>
        <p className="text-2xl font-extrabold text-blue-950">{value}</p>
        <p className="max-w-24 text-sm leading-5 text-blue-950/75">{label}</p>
      </div>
    </div>
  );
};
