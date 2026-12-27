export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
  /** Presentation: rendered as the large feature card. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "SnapLoad",
    featured: true,
    description:
      "Aplicación web para descargar audio y video de YouTube, YouTube Music y Spotify a partir de una URL. Cliente en Next.js y API REST en FastAPI con yt-dlp y spotdl, soporte para playlists y selección de calidad.",
    technologies: ["Python", "FastAPI", "Next.js", "TypeScript", "yt-dlp", "Docker"],
    image: "/preview/snapload-ui.png",
    imageAlt: "Interfaz de SnapLoad",
    github: "https://github.com/pabrax/SnapLoad",
    demo: "https://snap-load-ui.vercel.app",
  },
  {
    title: "Naux Discord Bot",
    description:
      "Bot de Discord de propósito general pensado como asistente personal: IA generativa, reproducción de música y comandos para servidores.",
    technologies: ["Python", "Discord.py", "Groq"],
    image: "/preview/naux_preview.png",
    imageAlt: "Naux, bot de Discord",
    github: "https://github.com/pabrax/naux-discord-bot",
  },
  {
    title: "doctool",
    description:
      "Caja de herramientas web para documentos: 24 utilidades para unir, dividir, comprimir y convertir PDF, imágenes y archivos de Office, con biblioteca e historial de versiones. Interfaz en React y API en FastAPI, desplegadas juntas en un contenedor Docker.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "LibreOffice", "Docker"],
    image: "/preview/doctool_preview.jpeg",
    imageAlt: "Pantalla de inicio de doctool con sus herramientas para PDF y Office",
    github: "https://github.com/pabrax/doctool",
    demo: "https://doctool-im5q.onrender.com/",
  },
  {
    title: "Portafolio",
    description:
      "Este sitio: portafolio personal con Next.js, TypeScript y Tailwind CSS, tema claro/oscuro y contenido tipado en módulos de datos.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/preview/portafolio_preview.jpeg",
    imageAlt: "Vista previa del portafolio",
    github: "https://github.com/pabrax/Portafolio",
    demo: "https://portafolio-lovat-rho.vercel.app/",
  },
];
