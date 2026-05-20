import {
  ArrowRight,
  Heart,
  HeartPulse,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "../ui/Button";
import { CollaborateCard } from "../ui/CollaborateCard";
import { StatCard } from "../ui/StatCard";

export const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative z-0 overflow-hidden bg-slate-50 px-6 "
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-bold text-white">
            PLATAFORMA DIGITAL DE SALUD - APP EN DESARROLLO
          </span>

          <h1 className="max-w-2xl text-3xl font-bold leading-tight text-blue-950 md:text-4xl lg:text-5xl">
            A.HORA SALUD{" "}
            <span className="text-blue-700 text-[40px]">DISPONIBLE</span>{" "}
            SIEMPRE <span className="text-cyan-600 "> CERCA TUYO</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 font-semibold text-blue-950">
            Conectamos personas con profesionales verificados, herramientas
            preventivas, orientacion de bienestar y acceso rápido desde una
            experiencia moderna, clara y segura.
          </p>

          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            <StatCard icon={Users} value="24/7" label="Acceso digital" />{" "}
            <StatCard
              icon={ShieldCheck}
              value="100%"
              label=" Profesionales verificados"
            />{" "}
            <StatCard icon={Heart} value="360°" label="Salud y bienestar" />
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button variant="primary">
              EXPLORA LA APP
              <ArrowRight className="ml-4 inline" size={25} />
            </Button>

            <Button className="bg-slate-50  border-2 border-blue-950 text-blue-950">
              CONOCÉ MÁS
            </Button>
          </div>
          <CollaborateCard />
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute -right-10 top-10 h-72 w-72 rounded-full bg-cyan-200/50 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />

          <div className="relative flex h-130 w-full max-w-md items-center justify-center rounded-[2rem] bg-gradient-to-br from-cyan-100 to-orange-100 p-8 shadow-xl">
            <div className="flex h-107.5 w-52 items-center justify-center rounded-4xl border-8 border-blue-950 bg-white shadow-2xl">
              <div className="px-5 text-center">
                <HeartPulse
                  className="mx-auto mb-4 text-orange-500"
                  size={54}
                />
                <p className="text-xl font-extrabold text-blue-950">
                  A.HORA SALUD
                </p>
                <p className="mt-3 text-sm text-slate-500">
                  Acá luego colocamos la imagen real de los celulares.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
