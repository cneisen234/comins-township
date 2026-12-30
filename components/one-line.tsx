"use client";

import { useEffect, useRef, useState } from "react";
import { LINE_FROM } from "./fan";
import { LINE_ENDS, lineSide } from "./feather-edge";

type Point = [x: number, y: number];

/** From point to point, with every corner rounded. */
function rounded(points: Point[], most: number): string {
  const bends = points.slice(1, -1).map((corner, i) => {
    const [before, after] = [points[i], points[i + 2]];
    const near = ([x, y]: Point) => {
      const far = Math.hypot(x - corner[0], y - corner[1]);
      const r = Math.min(most, far / 2) / far;
      return `${corner[0] + (x - corner[0]) * r} ${corner[1] + (y - corner[1]) * r}`;
    };
    return `L${near(before)}Q${corner.join(" ")} ${near(after)}`;
  });
  return `M${points[0].join(" ")}${bends.join("")}L${points[points.length - 1].join(" ")}`;
}

/** How round the line's corners are, at most, and in a narrow margin. */
const CORNER = 46;
const CORNER_OF_MARGIN = 1.6;
/** How far down the window people read: the line is drawn to there. */
const READ_TO = 0.8;
/** Always a little of it, so it never seems to be missing. */
const LEAST_DRAWN = 0.01;
/** Close enough to the end of the page, in pixels. */
const NEARLY = 4;

type Bulb = { x: number; y: number; turn: number; size: number; color: string };

/** One hangs this far from the next, and the wire this far down between two hooks. */
const BULB_EVERY = 62;
const HOOK_EVERY = 230;
const SAG = 38;
/** How big the bulbs are across the page. Down the side they fit between the window and the text. */
const ACROSS = 27;
const DOWN = 20;
const DOWN_OF_MARGIN = 0.65;
/** How far the ones down the side lean out, in degrees. */
const LEAN = 60;
/** No bulbs this close to where the lights begin, or to the footer. */
const CLEAR = { top: 24, bottom: 40 };
/** Wide enough to uncover a bulb on either side of the wire. */
const UNCOVERS = 130;
/** The wire, as a part of the line. */
const WIRE = 0.5;
const BULB_COLORS = ["var(--cream)", "var(--tan)", "var(--paper)", "var(--beak)"];

/** The wire across the page, hanging from hook to hook. */
function hanging(fromX: number, toX: number, y: number): Point[] {
  const swags = Math.max(1, Math.round(Math.abs(toX - fromX) / HOOK_EVERY));
  const steps = 8;
  return Array.from({ length: swags * steps + 1 }, (_, i) => {
    const part = (i % steps) / steps;
    return [fromX + ((toX - fromX) * i) / (swags * steps), y + SAG * 4 * part * (1 - part)];
  });
}

/** Where the bulbs are on the wire: they hang where it runs across, and lean out where it runs down. */
function bulbsOn(line: SVGPathElement, top: number, bottom: number, side: number): Bulb[] {
  const bulbs: Bulb[] = [];
  for (let at = BULB_EVERY / 2; at < line.getTotalLength(); at += BULB_EVERY) {
    const { x, y } = line.getPointAtLength(at);
    if (y < top || y > bottom) continue;
    const next = line.getPointAtLength(at + 1);
    const isAcross = Math.abs(next.x - x) > Math.abs(next.y - y);
    const lean = bulbs.length % 2 ? LEAN : -LEAN;
    const small = Math.min(DOWN, side * DOWN_OF_MARGIN);
    bulbs.push({ x, y, turn: isAcross ? 0 : lean, size: isAcross ? ACROSS : small, color: BULB_COLORS[bulbs.length % BULB_COLORS.length] });
  }
  return bulbs;
}

type Way = {
  path: string;
  thick: number;
  from: number;
  to: number;
  tall: number;
  /** What the line runs along, like the meetings, and how long it is when it gets there. */
  along?: { top: number; bottom: number; long: number };
  /** Where the line is a string of lights. */
  lit?: { top: number; bottom: number };
  side: number;
};

const lengthOf = (points: Point[]) => points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);

/**
 * From the turkey down one side, across the page at each section marked `data-line-under`, down the other, and in between
 * two feathers of the footer. In a section with `data-line-along`, it runs down there. In one with `data-line-lights`,
 * it hangs across the page like a wire.
 */
function wayDown(): Way | null {
  const turkey = document.querySelector<SVGSVGElement>("[data-line-goes]");
  const feathers = document.querySelector("[data-feathers]")?.getBoundingClientRect();
  const drawn = turkey?.getScreenCTM();
  if (!turkey || !feathers || !drawn) return null;
  const wide = document.documentElement.clientWidth;
  const side = lineSide();
  let isRight = turkey.dataset.lineGoes === "right";
  const start = new DOMPoint(isRight ? LINE_FROM.right : LINE_FROM.left, LINE_FROM.y).matrixTransform(drawn);
  const from = start.y + scrollY;
  const to = feathers.top + scrollY + feathers.height * LINE_ENDS;

  const points: Point[] = [[start.x, from]];
  let y = from;
  let along: Way["along"];
  const lights = document.querySelector("[data-line-lights]")?.getBoundingClientRect();
  const lit = lights && { top: lights.top + scrollY, bottom: to };
  const down = (x: number, end: number) => {
    if (lit && y > lit.top + 1) points.push(...hanging(points[points.length - 1][0], x, y).slice(1), [x, end]);
    else points.push([x, y], [x, end]);
    y = end;
    isRight = !isRight;
  };
  for (const section of document.querySelectorAll("[data-line-under]")) {
    const beside = section.querySelector("[data-line-along]")?.getBoundingClientRect();
    const x = beside?.left ?? (isRight ? wide - side : side);
    if (beside) along = { top: beside.top + scrollY, bottom: beside.bottom + scrollY, long: lengthOf([...points, [x, y], [x, beside.top + scrollY]]) };
    down(x, section.getBoundingClientRect().bottom + scrollY);
  }
  down(isRight ? wide - side : side, to);
  return { path: rounded(points, Math.min(CORNER, side * CORNER_OF_MARGIN)), thick: LINE_FROM.thick * drawn.a, from, to, tall: document.body.scrollHeight, along, lit, side };
}

/**
 * The turkey's outline, going on down the page as people scroll, to the feathers of the footer. `lights`: in the section
 * with `data-line-lights` it's a string of Christmas lights. They stay lit, and never blink.
 */
export function OneLine({ lights }: { lights?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const line = useRef<SVGPathElement>(null);
  // The same way again, for what's drawn along it: the light wire, and what the bulbs come out from under.
  const wire = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const night = useRef<SVGRectElement>(null);
  const [bulbs, setBulbs] = useState<Bulb[]>([]);

  useEffect(() => {
    const lessMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let way: Way | null = null;
    let long = 0;

    const draw = () => {
      if (!way || !line.current) return;
      const atTheEnd = scrollY >= document.documentElement.scrollHeight - innerHeight - NEARLY;
      const read = scrollY + innerHeight * READ_TO;
      const part = Math.min(1, Math.max(LEAST_DRAWN, (read - way.from) / (way.to - way.from)));
      const beside = way.along && read > way.along.top ? way.along.long + Math.min(read, way.along.bottom) - way.along.top : 0;
      const shown = lessMotion.matches || atTheEnd ? long : Math.max(long * part, beside);
      for (const path of [line, wire, reveal]) if (path.current) path.current.style.strokeDasharray = `${shown} ${long}`;
    };
    const lay = () => {
      way = wayDown();
      if (!way || !line.current || !svg.current) return;
      svg.current.style.height = `${way.tall}px`;
      for (const path of [line, wire, reveal]) path.current?.setAttribute("d", way.path);
      line.current.style.strokeWidth = `${way.thick}px`;
      if (way.lit && wire.current && night.current) {
        const top = way.lit.top + way.thick / 2;
        wire.current.style.strokeWidth = `${way.thick * WIRE}px`;
        night.current.setAttribute("y", `${top}`);
        night.current.setAttribute("height", `${way.lit.bottom - top}`);
        setBulbs(bulbsOn(line.current, top + CLEAR.top, way.lit.bottom - CLEAR.bottom, way.side));
      }
      long = line.current.getTotalLength();
      draw();
    };

    const sizes = new ResizeObserver(lay);
    sizes.observe(document.body);
    window.addEventListener("scroll", draw, { passive: true });
    lessMotion.addEventListener("change", draw);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", draw);
      lessMotion.removeEventListener("change", draw);
    };
  }, []);

  return (
    <svg ref={svg} className="pointer-events-none absolute top-0 left-0 z-1 h-0 w-full overflow-hidden" aria-hidden="true">
      <path ref={line} fill="none" stroke="var(--maroon)" strokeLinecap="round" strokeLinejoin="round" />
      {lights && (
        <>
          <clipPath id="night">
            <rect ref={night} width="100%" />
          </clipPath>
          <mask id="drawn-so-far" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <path ref={reveal} fill="none" stroke="white" strokeWidth={UNCOVERS} />
          </mask>
          <path ref={wire} fill="none" stroke="var(--tan)" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#night)" />
          <g mask="url(#drawn-so-far)">
            {bulbs.map((b) => (
              <g key={`${b.x} ${b.y}`} transform={`translate(${b.x} ${b.y}) rotate(${b.turn}) scale(${b.size})`}>
                <circle cy="0.7" r="0.95" fill={b.color} opacity="0.16" />
                <path d="M-0.17 -0.05H0.17V0.32H-0.17Z" fill="var(--beak)" />
                <path d="M-0.2 0.3C-0.52 0.62 -0.36 1.12 0 1.3C0.36 1.12 0.52 0.62 0.2 0.3Z" fill={b.color} />
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
