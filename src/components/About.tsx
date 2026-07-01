import { useReveal } from "../hooks/useReveal";

const softSkills = [
  "Resolución de problemas",
  "Pensamiento analítico",
  "Trabajo en equipo",
  "Comunicación efectiva",
  "Adaptabilidad",
  "Aprendizaje continuo",
  "Gestión del tiempo",
  "Atención al detalle",
  "Pensamiento crítico",
  "Iniciativa",
  "Planificación de proyectos",
  "Mentalidad ágil",
];

const projects = [
  {
    name: "NutriSync",
    role: "Diseñadora UX/UI · Desarrolladora Flutter",
    period: "May — Jul 2026",
    detail:
      "Plataforma web y móvil de seguimiento nutricional, construida sobre Clean Architecture y pensada junto a nutriólogos.",
  },
  {
    name: "Ñam Ñam",
    role: "Diseñadora UX/UI",
    period: "Ene — Abr 2026",
    detail:
      "Aplicación web para consulta de recetas con modo cocina en tiempo real, filtrado avanzado y panel administrativo.",
  },
  {
    name: "Organizador Académico",
    role: "Desarrolladora Android",
    period: "Ene — Abr 2026",
    detail:
      "App móvil en Kotlin y Jetpack Compose con arquitectura MVVM, persistencia local y captura multimedia vía CameraX.",
  },
  {
    name: "GlamSoft",
    role: "Diseñadora UX/UI",
    period: "Sep — Nov 2025",
    detail:
      "Sistema de gestión para estética: prototipos interactivos para citas y servicios, con foco en flujos de navegación.",
  },
];

export default function About() {
  const headingRef = useReveal<HTMLDivElement>();
  const timelineRef = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative px-6 py-32">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="reveal max-w-2xl mb-20">
          <span className="text-sm" style={{ color: "#6F6F6F" }}>
            Sobre mí
          </span>
          <h2
            className="text-4xl sm:text-6xl mt-3"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "-1px", color: "#000000" }}
          >
            Cómo trabajo.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-8 gap-y-10 mb-24">
          {softSkills.map((skill, index) => {
            return (
              <SoftSkillItem key={skill} skill={skill} index={index} />
            );
          })}
        </div>

        <div ref={timelineRef} id="projects" className="reveal max-w-2xl mb-12 scroll-mt-24">
          <h3
            className="text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-display)", color: "#000000" }}
          >
            Trabajo reciente.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SoftSkillItem({ skill, index }: { skill: string; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${(index % 4) * 80}ms` }}>
      <p
        className="text-xl sm:text-2xl italic"
        style={{ fontFamily: "var(--font-display)", color: "#000000" }}
      >
        {skill}.
      </p>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="reveal rounded-3xl p-8 border backdrop-blur-md flex flex-col gap-3"
      style={{
        transitionDelay: `${index * 90}ms`,
        backgroundColor: "rgba(255,255,255,0.28)",
        borderColor: "rgba(255,255,255,0.6)",
      }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h4
          className="text-2xl"
          style={{ fontFamily: "var(--font-display)", color: "#000000" }}
        >
          {project.name}
        </h4>
        <span className="text-xs whitespace-nowrap" style={{ color: "#6F6F6F" }}>
          {project.period}
        </span>
      </div>
      <span className="text-sm" style={{ color: "#6F6F6F" }}>
        {project.role}
      </span>
      <p className="text-sm leading-relaxed" style={{ color: "#000000" }}>
        {project.detail}
      </p>
    </div>
  );
}
