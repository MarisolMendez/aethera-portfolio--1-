import { Mail, Phone, MapPin, Code2 } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const contactItems = [
  {
    icon: Mail,
    label: "Correo",
    value: "escobarmarisol309@gmail.com",
    href: "mailto:escobarmarisol@gmail.com",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "9619334376",
    href: "tel:9619334376",
  },
  {
    icon: Code2,
    label: "GitHub",
    value: "https://github.com/MarisolMendez ",
    href: "https://github.com/MarisolMendez ",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Tuxtla Gutiérrez, Chiapas, México",
    href: undefined,
  },
];

export default function Contact() {
  const headingRef = useReveal<HTMLDivElement>();
  const cardsRef = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="relative px-6 py-32 max-w-7xl mx-auto text-center">
      <div ref={headingRef} className="reveal max-w-3xl mx-auto">
        <span className="text-sm" style={{ color: "#6F6F6F" }}>
          Contacto
        </span>
        <h2
          className="text-4xl sm:text-6xl md:text-7xl mt-3"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: "-1.5px",
            lineHeight: 1,
            color: "#000000",
          }}
        >
          Empecemos algo <em style={{ color: "#6F6F6F", fontStyle: "italic" }}>duradero.</em>
        </h2>
        <p className="text-base sm:text-lg mt-6 leading-relaxed" style={{ color: "#6F6F6F" }}>
          Disponible para colaborar en diseño de producto y desarrollo móvil. Escríbeme y
          conversemos sobre tu proyecto.
        </p>
      </div>

      <div
        ref={cardsRef}
        className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 max-w-3xl mx-auto"
      >
        {contactItems.map((item) => {
          const Icon = item.icon;
          const content = (
            <div
              className="rounded-2xl p-6 border backdrop-blur-md flex items-center gap-4 text-left transition-transform duration-200 hover:scale-[1.02]"
              style={{
                backgroundColor: "rgba(255,255,255,0.28)",
                borderColor: "rgba(255,255,255,0.6)",
              }}
            >
              <Icon className="shrink-0" size={20} color="#000000" strokeWidth={1.5} />
              <div>
                <span className="text-xs block" style={{ color: "#6F6F6F" }}>
                  {item.label}
                </span>
                <span className="text-sm" style={{ color: "#000000" }}>
                  {item.value}
                </span>
              </div>
            </div>
          );

          return item.href ? (
            <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {content}
            </a>
          ) : (
            <div key={item.label}>{content}</div>
          );
        })}
      </div>

      <a
        href="mailto:escobarmarisol@gmail.com"
        className="inline-block rounded-full px-14 py-5 text-base mt-16 transition-transform duration-200 hover:scale-[1.03]"
        style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
      >
        Comienza aquí
      </a>

      <footer className="mt-24 pt-8 border-t" style={{ borderColor: "var(--color-hairline)" }}>
        <p className="text-xs" style={{ color: "#6F6F6F" }}>
          Marisol® — Marisol Mendez Escobar, {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}
