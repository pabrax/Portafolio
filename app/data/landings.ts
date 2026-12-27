export type Landing = {
  /** Names the captures in public/preview/landings. */
  slug: string;
  name: string;
  trade: string;
  area: string;
  description: string;
  technologies: string[];
  demo?: string;
};

export const landings: Landing[] = [
  {
    slug: "coyuntura",
    name: "Coyuntura",
    trade: "Fisioterapia",
    area: "Laureles",
    description: "Tocas en una figura la articulación que te duele y reservas una hora de valoración.",
    technologies: ["Astro", "JavaScript", "SVG"],
    demo: "https://coyuntura.pabrax.workers.dev",
  },
  {
    slug: "pliego",
    name: "Pliego",
    trade: "Láminas y afiches",
    area: "Carlos E. Restrepo",
    description: "Cuelgas cada lámina a escala en una pared, cambias tamaño y marco, y el pedido sale listo para WhatsApp.",
    technologies: ["Astro", "JavaScript", "Blender"],
    demo: "https://pliego.pabrax.workers.dev",
  },
  {
    slug: "hierro-claro",
    name: "Hierro Claro",
    trade: "Metalistería",
    area: "Guayabal",
    description: "Escribes las medidas de una reja, un portón o una escalera y el plano y el precio aproximado cambian al momento.",
    technologies: ["Astro", "JavaScript", "SVG"],
    demo: "https://hierro-claro.pabrax.workers.dev",
  },
  {
    slug: "tambora",
    name: "Tambora",
    trade: "Teclado mecánico",
    area: "Ciudad del Río",
    description: "Escoges color e interruptores y pruebas el teclado en 3D escribiendo con el tuyo.",
    technologies: ["Astro", "Three.js", "Blender"],
    demo: "https://tambora.pabrax.workers.dev",
  },
];
