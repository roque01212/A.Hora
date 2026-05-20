import { Clock3, ShieldCheck, UserCheck, FileCheck2 } from "lucide-react";
import { BenefitItem } from "../ui/BenefitItem";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Seguridad y privacidad",
    description: "Protegemos tus datos personales.",
  },
  {
    icon: UserCheck,
    title: "Profesionales verificados",
    description: "Equipos de salud calificados.",
  },
  {
    icon: FileCheck2,
    title: "Información confiable",
    description: "Contenido avalado por profesionales.",
  },
  {
    icon: Clock3,
    title: "Siempre disponible",
    description: "Cuando más lo necesitás, estamos.",
  },
];

export const BenefitsSection = () => {
  return (
    <section id="beneficios" className="bg-white px-6 pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <BenefitItem
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              hasBorder={index !== benefits.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
