import { Heart } from "lucide-react";

import doctorsImage from "../../images/docs.png";
import familyImage from "../../images/family.png";

export const TrustSection = () => {
  return (
    <section id="profesionales" className="bg-white px-6 pb-20">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl bg-white shadow-lg">
          <div className="grid min-h-82.5 md:grid-cols-[1fr_0.9fr_1fr]">
            {/* Imagen izquierda */}
            <div className="relative min-h-65 overflow-hidden md:min-h-82.5">
              <img
                src={doctorsImage}
                alt="Profesionales de salud"
                className="h-full w-full object-cover"
              />

              {/* Degradado hacia el centro */}
              <div className="absolute inset-y-0 right-0 hidden w-48 bg-linear-to-l from-white to-transparent md:block" />
            </div>

            {/* Texto central */}
            <div className="relative z-10 flex flex-col items-center justify-center bg-white px-6 py-10 text-center">
              <Heart
                className="mb-4 text-cyan-600"
                size={48}
                strokeWidth={1.8}
              />

              <h2 className="text-xl font-extrabold uppercase leading-tight text-blue-950 md:text-2xl">
                Profesionales que cuidan,
                <br />
                personas que confían
              </h2>

              <div className="my-5 h-1 w-12 rounded-full bg-cyan-500" />

              <p className="max-w-xs text-sm font-bold uppercase leading-6 text-blue-950">
                Juntos construimos una salud más humana y accesible para todos.
              </p>
            </div>

            {/* Imagen derecha */}
            <div className="relative min-h-65 overflow-hidden md:min-h-82.5">
              <img
                src={familyImage}
                alt="Familia feliz usando servicios de salud"
                className="h-full w-full object-cover"
              />

              {/* Degradado hacia el centro */}
              <div className="absolute inset-y-0 left-0 hidden w-48 bg-linear-to-r from-white to-transparent md:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
