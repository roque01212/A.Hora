import { Zap, type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) => {
  return (
    <article className="flex min-h-67.5 flex-col items-center rounded-3xl bg-white px-6 py-8 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 ${Icon === Zap ? "text-orange-500" : "text-cyan-600"}`}
      >
        <Icon size={42} strokeWidth={2.2} />
      </div>

      <h3 className="text-2xl font-bold leading-tight text-blue-950">
        {title}
      </h3>

      <p className="mt-5 mb-4 text-sm leading-6 text-blue-950/75">
        {description}
      </p>

      <span className="mt-auto block h-1 w-12 rounded-full bg-orange-500" />
    </article>
  );
};
