import Nav from "./Nav";

export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen w-full overflow-hidden">
      <Nav />

      <div
        className="relative flex flex-col items-center justify-center text-center px-6 pb-40"
        style={{ paddingTop: "calc(8rem - 75px)" }}
      >
        <h1
          className="text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal animate-fade-rise"
          style={{
            fontFamily: "var(--font-display)",
            lineHeight: 0.95,
            letterSpacing: "-2.46px",
            color: "#000000",
          }}
        >
          Más allá del <em style={{ color: "#6F6F6F", fontStyle: "italic" }}>ruido,</em>{" "}
          diseñamos <em style={{ color: "#6F6F6F", fontStyle: "italic" }}>lo esencial.</em>
        </h1>

        <p
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay"
          style={{ color: "#6F6F6F" }}
        >
          Creo plataformas para mentes brillantes y equipos audaces. A través del diseño UX/UI y
          el desarrollo móvil, construyo espacios digitales para el trabajo profundo y los flujos
          claros.
        </p>

        <a
          href="#contact"
          className="rounded-full px-14 py-5 text-base mt-12 transition-transform duration-200 hover:scale-[1.03] animate-fade-rise-delay-2"
          style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
        >
          Comienza aquí
        </a>
      </div>
    </div>
  );
}
