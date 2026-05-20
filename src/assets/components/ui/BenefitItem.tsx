import type { LucideIcon } from "lucide-react";

interface BenefitItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  hasBorder?: boolean;
}

export const BenefitItem = ({
  icon: Icon,
  title,
  description,
  hasBorder = false,
}: BenefitItemProps) => {
  return (
    <article
      className={`flex items-start gap-4 px-4 py-3 ${
        hasBorder ? "lg:border-r lg:border-slate-200" : ""
      }`}
    >
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
        <Icon size={40} strokeWidth={2} />
      </div>

      <div>
        <h3 className="text-md font-bold text-blue-950">{title}</h3>

        <p className="mt-1 text-md font-semibold leading-5 text-blue-950/70">
          {description}
        </p>
      </div>
    </article>
  );
};
