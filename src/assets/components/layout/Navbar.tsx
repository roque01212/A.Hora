import { Heart, MessageCircle } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const navLinks = [
    { label: "Inicio", href: "#inicio", id: "inicio" },
    { label: "Funciones", href: "#funciones", id: "funciones" },
    { label: "Profesionales", href: "#profesionales", id: "profesionales" },
    { label: "Beneficios", href: "#beneficios", id: "beneficios" },
    { label: "Sobre nosotros", href: "#nosotros", id: "nosotros" },
    { label: "Contacto", href: "#contacto", id: "contacto" },
  ];

  const [activeSection, setActiveSection] = useState("inicio");
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md ">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a
          href="#inicio"
          onClick={() => setActiveSection("inicio")}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl text-orange-500">
            <Heart size={100} strokeWidth={2.5} />
          </div>

          <div className="leading-tight">
            <p className="text-2xl font-bold tracking-tight text-blue-950">
              A.HORA
            </p>
            <p className="text-xl font-bold tracking-tight text-blue-950">
              SALUD
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-bold uppercase text-blue-950 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative transition hover:text-cyan-600  "text-blue-950"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-3 left-0 h-0.5 w-full rounded-full bg-orange-500" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex flex-col">
          <a
            href="#contacto"
            className="flex w-55 items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-cyan-700"
          >
            <MessageCircle size={30} />
            <span className="text-center">
              CONTACTO <br />
              <span className="font-semibold">con A.HORA SALUD</span>
            </span>
          </a>

          <a
            href="#colabora"
            className="flex w-55 items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-600"
          >
            <Heart size={30} />
            <span className="text-center">
              COLABORA <br />
              <span className="font-semibold">en la aplicación</span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
};
