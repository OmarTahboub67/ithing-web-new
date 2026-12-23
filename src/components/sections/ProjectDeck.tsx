"use client";

import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Arrow } from "@/components/ui/arrow";
import { Button, buttonStyles } from "@/components/ui/button";
import { getDirection } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import type { getProjects } from "@/lib/content";

type Project = Awaited<ReturnType<typeof getProjects>>[number];

/** Cards you can see at once: the front one and two behind it. */
const VISIBLE = 3;
const SWIPE_DISTANCE = 50;

const cardStyles =
  "col-start-1 row-start-1 origin-top rounded-panel border border-line shadow-[0_16px_48px_rgb(0_0_0/.07)]";

/** 0 is the front card. Each card behind sits higher and a little smaller. */
function depthStyle(depth: number): CSSProperties {
  const level = Math.min(depth, VISIBLE - 1);
  return {
    zIndex: VISIBLE - level,
    transform: level
      ? `translateY(${level * -20}px) scale(${1 - level * 0.05})`
      : "none",
    opacity: depth < VISIBLE ? 1 : 0,
  };
}

export function ProjectDeck({ projects }: { projects: Project[] }) {
  const t = useTranslations("projectDeck");
  const isRtl = getDirection(useLocale()) === "rtl";
  const [front, setFront] = useState(0);
  const [moving, setMoving] = useState<{
    index: number;
    animation: "leave" | "enter";
  } | null>(null);
  const swipeStart = useRef<number | null>(null);

  const total = projects.length;
  const hasControls = total > 1;

  function showNext() {
    setMoving({ index: front, animation: "leave" });
    setFront((front + 1) % total);
  }

  function showPrevious() {
    const previous = (front - 1 + total) % total;
    setMoving({ index: previous, animation: "enter" });
    setFront(previous);
  }

  /** Moving towards the left means "next" in English and "previous" in Arabic. */
  function move(towards: "left" | "right") {
    if ((towards === "left") === isRtl) showPrevious();
    else showNext();
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (!hasControls) return;
    // The right arrow key brings in the card from the right.
    if (event.key === "ArrowRight") move("left");
    if (event.key === "ArrowLeft") move("right");
  }

  function handlePointerUp(event: PointerEvent) {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= SWIPE_DISTANCE) {
      move(distance < 0 ? "left" : "right");
    }
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={t("label")}
      onKeyDown={handleKeyDown}
    >
      <div
        className="grid touch-pan-y pt-10 ltr:[--deck-side:-70%] ltr:[--deck-tilt:-6deg] rtl:[--deck-side:70%] rtl:[--deck-tilt:6deg]"
        onPointerDown={(event) => {
          if (hasControls && event.pointerType !== "mouse") {
            swipeStart.current = event.clientX;
          }
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        {/* Blank cards keep the look of a deck until there are enough projects. */}
        {Array.from({ length: Math.max(0, VISIBLE - total) }, (_, index) => (
          <div
            key={`blank-${index}`}
            aria-hidden="true"
            className={cn(cardStyles, "bg-card")}
            style={depthStyle(total + index)}
          />
        ))}
        {projects.map((project, index) => {
          const depth = (index - front + total) % total;
          const animation = moving?.index === index ? moving.animation : null;

          return (
            <article
              key={project.id}
              inert={depth !== 0}
              onAnimationEnd={() => setMoving(null)}
              className={cn(
                cardStyles,
                "overflow-hidden bg-surface transition-[transform,opacity] duration-500 ease-out",
                animation === "leave" && "animate-deck-leave",
                animation === "enter" && "animate-deck-enter",
              )}
              style={depthStyle(depth)}
            >
              <ProjectCard project={project} />
            </article>
          );
        })}
      </div>
      {hasControls && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button
            variant="quiet"
            size="compact"
            aria-label={t("previous")}
            onClick={showPrevious}
            className="w-10 px-0"
          >
            <ChevronLeft aria-hidden strokeWidth={1.8} className="size-5 rtl:-scale-x-100" />
          </Button>
          <p
            aria-live="polite"
            className="min-w-16 text-center font-medium text-muted tabular-nums"
          >
            {t("position", { current: front + 1, total })}
          </p>
          <Button
            variant="quiet"
            size="compact"
            aria-label={t("next")}
            onClick={showNext}
            className="w-10 px-0"
          >
            <ChevronRight aria-hidden strokeWidth={1.8} className="size-5 rtl:-scale-x-100" />
          </Button>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("projectDeck");
  const site = project.url && new URL(project.url).hostname.replace("www.", "");

  return (
    <div className="grid h-full nav:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
      <div className="relative aspect-video overflow-hidden bg-pic nav:h-full nav:w-full">
        {project.screenshot ? (
          <Image
            src={project.screenshot.src}
            alt={project.screenshot.alt}
            fill
            sizes="(min-width: 1400px) 790px, (min-width: 861px) 58vw, 90vw"
            draggable={false}
            className="object-cover object-top"
          />
        ) : (
          <ImageIcon
            aria-hidden
            strokeWidth={1.6}
            className="absolute inset-0 m-auto size-14 text-frame"
          />
        )}
      </div>
      <div className="flex flex-col items-start border-line p-[clamp(22px,3vw,40px)] max-nav:border-t nav:justify-center nav:border-s">
        <p className="mb-3 rounded-full bg-card px-3 py-1 text-[13px] font-semibold text-red">
          {t(project.placeholder ? "sample" : project.kind)}
        </p>
        <h2 className="mb-3 text-[clamp(24px,2.6vw,34px)]">{project.name}</h2>
        <p className="text-muted">{project.description}</p>
        {project.url && site && (
          <a
            href={project.url}
            className={cn(buttonStyles({ variant: "secondary" }), "mt-6")}
          >
            {/* The address stays left to right inside Arabic text. */}
            <span>{t.rich("visit", { site: () => <bdi>{site}</bdi> })}</span>
            <Arrow />
          </a>
        )}
      </div>
    </div>
  );
}
