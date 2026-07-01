import { useReveal } from "../hooks/useReveal";

type Discipline = {
  title: string;
  note: string;
  skills: string[];
};

const disciplines: Discipline[] = [
  {
    title: "Diseño de producto",
    note: "De la idea al flujo navegable",
    skills: [
      "Figma",
      "Wireframing",
      "Prototipado interactivo",
      "Diseño UX/UI",
      "Diseño de flujos de navegación",
      "Enfoque centrado en el usuario",
    ],
  },
  {
    title: "Desarrollo móvil",
    note: "De la maqueta al código en producción",
    skills: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Kotlin",
      "Jetpack Compose",
      "Arquitectura MVVM",
      "Clean Architecture",
      "CameraX",
    ],
  },
  {
    title: "Datos e ingeniería",
    note: "Lo que sostiene la interfaz",
    skills: ["Room Database", "SQLite", "Análisis de requerimientos", "Documentación de software"],
  },
  {
    title: "Flujo de trabajo",
    note: "Cómo se construye, no solo qué",
    skills: ["GitHub", "Android Studio", "Visual Studio Code", "Scrum", "Metodologías ágiles"],
  },
];

function DisciplineCard({ discipline, index }: { discipline: Discipline; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal rounded-3xl p-8 border backdrop-blur-md"
      style={{
        transitionDelay: `${index * 90}ms`,
        backgroundColor: "rgba(255,255,255,0.28)",
        borderColor: "rgba(255,255,255,0.6)",
      }}
    >
      <span className="text-sm" style={{ color: "#6F6F6F" }}>
        {discipline.note}
      </span>
      <h3
        className="text-3xl mt-2 mb-6"
        style={{ fontFamily: "var(--font-display)", color: "#000000" }}
      >
        {discipline.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {discipline.skills.map((skill) => (
          <span
            key={skill}
            className="text-sm px-4 py-2 rounded-full border transition-colors"
            style={{
              borderColor: "rgba(0,0,0,0.15)",
              color: "#000000",
              backgroundColor: "rgba(255,255,255,0.35)",
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Studio() {
  const headingRef = useReveal<HTMLDivElement>();

  return (
    <section id="studio" className="relative px-6 py-32 max-w-7xl mx-auto">
      <div ref={headingRef} className="reveal max-w-2xl mb-16">
        <span className="text-sm" style={{ color: "#6F6F6F" }}>
          Skills
        </span>
        <h2
          className="text-4xl sm:text-6xl mt-3"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-1px", color: "#000000" }}
        >
          Instrumentos del oficio.
        </h2>
        <p className="text-base sm:text-lg mt-6 leading-relaxed" style={{ color: "#6F6F6F" }}>
          Diseño y construyo software desde la Ingeniería en Tecnologías de la Información,
          moviéndome sin fricción entre Figma y el código que termina en producción.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {disciplines.map((discipline, index) => (
          <DisciplineCard key={discipline.title} discipline={discipline} index={index} />
        ))}
      </div>
    </section>
  );
}
