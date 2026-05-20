import { BookOpenText, CalendarDays, Leaf, MapPin, Zap } from "lucide-react";
import { FeatureCard } from "../ui/FeactureCard";

const features = [
  {
    icon: MapPin,
    title: "Profesionales cerca tuyo",
    description: "Encontrá profesionales verificados cerca de tu ubicación.",
  },
  {
    icon: BookOpenText,
    title: "Bio Medicina informativa",
    description: "Buscá síntomas, conocé causas, recomendaciones y cuidados.",
  },
  {
    icon: Zap,
    title: "Acciones rápidas",
    description:
      "Accedé a guías, primeros auxilios, números de emergencia y más.",
  },
  {
    icon: Leaf,
    title: "Bienestar integral",
    description:
      "Mejorá tu calidad de vida con hábitos, ejercicios y bienestar mental.",
  },
  {
    icon: CalendarDays,
    title: "Perfil y turnos",
    description: "Gestioná tus turnos, favoritos, historial y mensajes.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="funciones" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold uppercase text-blue-950 md:text-4xl">
            Así funciona <span className="text-cyan-600">A.HORA SALUD</span>
          </h2>

          <p className="mt-3 text-blue-950/70">
            Todo lo que necesitás, en un solo lugar.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
