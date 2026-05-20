import { ChevronRight, HandHeart } from "lucide-react";

export const CollaborateCard = () => {
  return (
    <a
      href="#colabora"
      className="mt-6 flex max-w-xl items-center justify-between rounded-2xl border border-cyan-500/40 bg-cyan-50/60 px-5 py-4 shadow-sm transition hover:border-cyan-600 hover:bg-cyan-50"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center text-cyan-600">
          <HandHeart size={44} strokeWidth={1.8} />
        </div>

        <div>
          <h3 className="text-base font-extrabold uppercase text-blue-950">
            Colaborá en la aplicación
          </h3>

          <p className="mt-1 max-w-sm text-sm leading-5 text-blue-950/75">
            Tu aporte nos ayuda a seguir desarrollando una plataforma de salud
            más inclusiva y accesible.
          </p>
        </div>
      </div>

      <ChevronRight className="shrink-0 text-blue-950" size={26} />
    </a>
  );
};
