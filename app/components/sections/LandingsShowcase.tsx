import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { landings, type Landing } from "@/data/landings";
import { Button } from "../ui/button";
import { TechList } from "../common/TechBadge";
import { LandingsCarousel } from "./LandingsCarousel";

function LandingCaptures({ landing }: { landing: Landing }) {
  return (
    <div className="relative self-center pb-6 pr-3 sm:pb-8 sm:pr-6">
      <Image
        src={`/preview/landings/${landing.slug}-desktop.webp`}
        alt={`Página de ${landing.name} en computador`}
        width={1440}
        height={900}
        sizes="(min-width: 1024px) 600px, 90vw"
        className="h-auto w-full rounded-xl border bg-muted"
      />
      <Image
        src={`/preview/landings/${landing.slug}-phone.webp`}
        alt={`Página de ${landing.name} en celular`}
        width={585}
        height={1266}
        sizes="(min-width: 1024px) 140px, 25vw"
        className="absolute bottom-0 right-0 h-auto w-[23%] rounded-xl border bg-muted shadow-xl shadow-black/25"
      />
    </div>
  );
}

function LandingSlide({ landing }: { landing: Landing }) {
  const titleId = `landing-${landing.slug}`;

  return (
    <li className="flex w-[calc(100%-2rem)] shrink-0 snap-start sm:w-[calc(100%-4rem)]">
      <article aria-labelledby={titleId} className="grid w-full content-start gap-6 rounded-3xl border bg-card p-4 sm:p-6 lg:grid-cols-[1.7fr_1fr] lg:content-stretch lg:gap-8 lg:p-8">
        <LandingCaptures landing={landing} />
        <div className="flex flex-col items-start justify-center">
          <h4 id={titleId} className="font-display-tight text-3xl lg:text-4xl">
            {landing.name}
          </h4>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-primary">
            {landing.trade} · {landing.area}, Medellín
          </p>
          <p className="mb-5 mt-4 leading-relaxed text-muted-foreground">{landing.description}</p>
          <TechList items={landing.technologies} label={`Tecnologías de ${landing.name}`} />
          {landing.demo && (
            <Button className="mt-5 h-11" asChild>
              <a href={landing.demo} target="_blank" rel="noopener noreferrer" aria-label={`Ver la página de ${landing.name}`}>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Ver la página
              </a>
            </Button>
          )}
        </div>
      </article>
    </li>
  );
}

/** Block of the projects section with the landing pages. */
export function LandingsShowcase() {
  return (
    <div id="landings" className="mt-16 scroll-mt-20 sm:mt-20">
      <h3 className="font-display-tight text-3xl sm:text-4xl">Landing pages</h3>
      <p className="mb-8 mt-3 max-w-2xl text-lg leading-snug text-muted-foreground">
        Diseño y desarrollo de principio a fin. Cada una gira en torno a una acción: reservar, pedir, cotizar o probar el producto.
      </p>

      <LandingsCarousel names={landings.map((landing) => landing.name)}>
        {landings.map((landing) => (
          <LandingSlide key={landing.slug} landing={landing} />
        ))}
      </LandingsCarousel>
    </div>
  );
}
