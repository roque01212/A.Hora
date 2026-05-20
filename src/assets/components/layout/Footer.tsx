import { Heart } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { BsYoutube } from "react-icons/bs";
import { ImLinkedin } from "react-icons/im";

const footerLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Funciones", href: "#funciones" },
  { label: "Profesionales", href: "#profesionales" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Contacto", href: "#contacto" },
];

export const Footer = () => {
  return (
    <footer id="contacto" className="bg-[#025DA4] px-6 pt-16 text-white">
      <div className="mx-auto max-w-7xl ">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Marca */}
          <div className="col-span-2 flex items-start gap-6">
            <a href="#inicio" className="flex items-center gap-3">
              <div className="flex items-center justify-center rounded-2xl text-orange-500">
                <Heart size={80} />
              </div>

              <div className="leading-tight">
                <p className="text-2xl font-bold tracking-tight">A.HORA</p>
                <p className="text-2xl font-bold tracking-tight">SALUD</p>
              </div>
            </a>
            <div className=" ">
              <p className="mb-10 max-w-sm text-md leading-6 text-white/70">
                A.HORA SALUD es una plataforma digital de salud que conecta
                personas, profecionales y herramientas para una vida más
                saludable
              </p>
              <p>
                © {new Date().getFullYear()} A.HORA SALUD. Todos los derechos
                reservados.
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-md font-bold  tracking-wide ">Enlaces</h3>

            <ul className=" mt-2 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-md text-white/70 transition hover:text-orange-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-md font-extrabold  tracking-wide ">Legal</h3>

            <div className="mt-5 space-y-4 text-md text-white/70">
              <p className="flex items-start gap-3">Términos y condiciones</p>

              <p className="flex items-start gap-3">Politica de Privacidad</p>
            </div>
          </div>

          {/* Redes */}
          <div>
            <h3 className="text-md font-bold  tracking-wide ">Seguinos</h3>

            <p className="mt-5 text-md leading-6 text-white/70">
              Conocé novedades, avances de la aplicación y contenido de salud.
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-14 w-14 items-center justify-center rounded-full  text-white transition hover:text-cyan-500"
              >
                <CiFacebook size={40} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-14 w-14 items-center justify-center rounded-full  text-white transition hover:text-cyan-500"
              >
                <FaInstagram size={40} />
              </a>
              <a
                href="#"
                aria-label="Youtube"
                className="flex h-14 w-14 items-center justify-center rounded-full  text-white transition hover:text-cyan-500"
              >
                <BsYoutube size={40} />
              </a>
              <a
                href="#"
                aria-label="Inkedin"
                className="flex h-14 w-14 items-center justify-center rounded-full  text-white transition hover:text-cyan-500"
              >
                <ImLinkedin size={40} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
