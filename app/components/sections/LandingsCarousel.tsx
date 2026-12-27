"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";

type LandingsCarouselProps = {
  names: string[];
  /** One list item per name, in the same order. */
  children: React.ReactNode;
};

function slidesOf(track: HTMLElement) {
  return Array.from(track.querySelectorAll<HTMLElement>(":scope > ul > li"));
}

/** Scroll position that puts a slide at the start of the track, within its range. */
function positionOf(track: HTMLElement, slides: HTMLElement[], index: number) {
  return Math.min(slides[index].offsetLeft - slides[0].offsetLeft, track.scrollWidth - track.clientWidth);
}

function nearestIndex(track: HTMLElement) {
  const slides = slidesOf(track);
  const distances = slides.map((_, index) => Math.abs(positionOf(track, slides, index) - track.scrollLeft));
  return distances.indexOf(Math.min(...distances));
}

/** Without a scroll event for this long, the track has stopped. */
const SETTLE_MS = 150;

const arrowClass = "size-11 rounded-full aria-disabled:cursor-default aria-disabled:opacity-40";

/** Native scroll-snap track; the controls appear only once JavaScript can drive them. */
export function LandingsCarousel({ names, children }: LandingsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  /** Slide the track is still travelling to, so quick clicks add up. */
  const targetRef = useRef<number | null>(null);
  const settleRef = useRef<number | undefined>(undefined);
  const [isEnhanced, setIsEnhanced] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === names.length - 1;

  const waitForSettle = () => {
    window.clearTimeout(settleRef.current);
    settleRef.current = window.setTimeout(() => (targetRef.current = null), SETTLE_MS);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const sync = () => {
      waitForSettle();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActiveIndex(nearestIndex(track)));
    };

    setIsEnhanced(true);
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settleRef.current);
      track.removeEventListener("scroll", sync);
    };
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track || index < 0 || index >= names.length) return;

    targetRef.current = index;
    waitForSettle();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: positionOf(track, slidesOf(track), index), behavior: reducedMotion ? "auto" : "smooth" });
  };

  const step = (offset: number) => goTo((targetRef.current ?? activeIndex) + offset);

  return (
    <div>
      {isEnhanced && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <ul aria-label="Elegir landing page" className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
            {names.map((name, index) => (
              <li key={name}>
                <Button
                  type="button"
                  variant={index === activeIndex ? "default" : "outline"}
                  className="h-11 w-full rounded-full"
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                >
                  {name}
                </Button>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex gap-2">
            {/* aria-disabled rather than disabled: keyboard focus stays on the button at the ends. */}
            <Button type="button" variant="outline" size="icon" className={arrowClass} aria-label="Anterior" aria-disabled={isFirst} onClick={() => step(-1)}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="icon" className={arrowClass} aria-label="Siguiente" aria-disabled={isLast} onClick={() => step(1)}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}

      <div
        ref={trackRef}
        role="region"
        aria-label="Carrusel de landing pages"
        tabIndex={0}
        className={cn(
          "relative snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-3xl",
          isEnhanced && "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        <ul className="flex gap-3 sm:gap-4">{children}</ul>
      </div>
    </div>
  );
}
