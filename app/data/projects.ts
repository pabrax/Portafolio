export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
  /** Shown instead of links when there is nothing public to open yet. */
  status?: string;
  /** Presentation: one large card, a row in focus, then compact cards. */
  tier: "lead" | "focus" | "more";
};

export const projects: Project[] = [
  {
    title: "doctool",
    tier: "lead",
    description:
      "Caja de herramientas web para documentos: 24 utilidades para unir, dividir, comprimir y convertir PDF, imágenes y archivos de Office, con biblioteca e historial de versiones. Interfaz en React y API en FastAPI, desplegadas juntas en un contenedor Docker.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "LibreOffice", "Docker"],
    image: "/preview/doctool_preview.jpeg",
    imageAlt: "Pantalla de inicio de doctool con sus herramientas para PDF y Office",
    github: "https://github.com/pabrax/doctool",
    demo: "https://doctool-im5q.onrender.com/",
  },
  {
    title: "Naux Discord Bot",
    tier: "focus",
    description:
      "Asistente para servidores de Discord con comandos slash: conversa con un modelo de IA a través de Groq, reproduce música en los canales de voz y ofrece un menú de acciones con botones.",
    technologies: ["Python", "discord.py", "Groq", "yt-dlp"],
    image: "/preview/naux_preview.jpeg",
    imageAlt: "Mensaje de Naux en Discord presentando sus funciones",
    github: "https://github.com/pabrax/naux-discord-bot",
  },
  {
    title: "RAG para documentos",
    tier: "focus",
    description:
      "Responde preguntas sobre tus documentos con la cita del documento, y avisa cuando la respuesta no está en ellos. Combina búsqueda por significado y por palabras, y mide su calidad con una batería de preguntas propia.",
    technologies: ["Python", "FastAPI", "React", "SQLite", "Embeddings", "OpenRouter"],
    image: "/preview/rag_preview.jpeg",
    imageAlt: "Respuesta del sistema RAG con la cita del documento de origen",
    status: "En desarrollo",
  },
  {
    title: "SnapLoad",
    tier: "more",
    description:
      "Aplicación web para descargar audio y video de YouTube, YouTube Music y Spotify a partir de una URL. Cliente en Next.js y API REST en FastAPI con yt-dlp y spotdl, soporte para playlists y selección de calidad.",
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "yt-dlp", "Docker"],
    image: "/preview/snapload-ui.png",
    imageAlt: "Interfaz de SnapLoad",
    github: "https://github.com/pabrax/SnapLoad",
    demo: "https://snap-load-ui.vercel.app",
  },
  {
    title: "Portafolio",
    tier: "more",
    description:
      "Este sitio: portafolio personal con Next.js, TypeScript y Tailwind CSS, tema claro/oscuro y contenido tipado en módulos de datos.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/preview/portafolio_preview.jpeg",
    imageAlt: "Vista previa del portafolio",
    github: "https://github.com/pabrax/Portafolio",
    demo: "https://portafolio.pabrax.workers.dev/",
  },
];
