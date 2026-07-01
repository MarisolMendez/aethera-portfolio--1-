const links = [
  { label: "Inicio", href: "#home", active: true },
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#studio" },
  { label: "Proyectos", href: "#projects" },
  { label: "Contacto", href: "#contact" },
];

export default function Nav() {
  return (
    <nav
      className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <a
        href="#home"
        className="text-3xl tracking-tight"
        style={{ fontFamily: "var(--font-display)", color: "#000000" }}
      >
        Marisol<sup className="text-base align-super">®</sup>
      </a>

      <div className="hidden md:flex items-center gap-8 text-sm">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="transition-colors hover:text-black"
            style={{ color: link.active ? "#000000" : "#6F6F6F" }}
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="rounded-full px-6 py-2.5 text-sm transition-transform duration-200 hover:scale-[1.03]"
        style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
      >
        Comienza aquí
      </a>
    </nav>
  );
}
