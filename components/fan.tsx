"use client";

import { useId, type CSSProperties } from "react";
import type { WeekHours } from "@/lib/hours";
import { Corn, Wheat } from "./crops";
import { Turkey } from "./turkey";
import { useOpen } from "./use-open";

/** Half as wide as it's drawn, and how far the ground is under the middle of the tail. */
const REACH = 1010;
const GROUND = 70;
const TURKEY = 0.8;
/** As thick as the turkey's own outline. */
const LINE = 29.5 * TURKEY;
const TAIL_LINE = 22;

/** From the logo's picture to the fan. */
const x = (at: number) => (at - 455) * TURKEY;
const y = (at: number) => (at - 890) * TURKEY + GROUND - 62;

// Where the neck's outline ends in their logo. From there it bends into the ground on both sides.
const LEFT = { x: x(271), y: y(881), above: `${x(284)} ${y(850)}`, end: x(271) - 130 };
const RIGHT = { x: x(642), y: y(897), above: `${x(633)} ${y(866)}`, end: x(642) + 120 };
const LEFT_BEND = `C${LEFT.x - 14} ${LEFT.y + 34} ${LEFT.x - 52} ${GROUND} ${LEFT.end} ${GROUND}`;
const RIGHT_BEND = `C${RIGHT.x + 10} ${RIGHT.y + 34} ${RIGHT.x + 44} ${GROUND} ${RIGHT.end} ${GROUND}`;
const PAST_THE_WINDOW = 9000;

/** Where the line goes on from the turkey, down the page, in the measures of its drawing. */
export const LINE_FROM = { left: LEFT.end + 1, right: RIGHT.end - 1, y: GROUND, thick: LINE };

/** A feather pointing up from the middle of the tail. */
function feather(long: number, half: number): string {
  const s = long - half * 0.92;
  return `M-9 -40C${-half * 0.42} ${-s * 0.5} ${-half} ${-s * 0.8} ${-half} ${-s}C${-half} ${-long - half * 0.02} ${-half * 0.5} ${-long} 0 ${-long}C${half * 0.5} ${-long} ${half} ${-long - half * 0.02} ${half} ${-s}C${half} ${-s * 0.8} ${half * 0.42} ${-s * 0.5} 9 -40Z`;
}

type Band = { color: string; shorter: number; narrower: number };
type Row = { count: number; long: number; half: number; spread: number; folded: [number, number]; color: string; bands: Band[]; quill?: boolean };

const TAIL: Row[] = [
  {
    count: 13,
    long: 985,
    half: 138,
    spread: 83,
    folded: [-87, -62],
    color: "var(--cream)",
    bands: [
      { color: "var(--maroon)", shorter: 62, narrower: 0.86 },
      { color: "var(--beak)", shorter: 122, narrower: 0.74 },
    ],
    quill: true,
  },
  { count: 11, long: 765, half: 120, spread: 80, folded: [-85, -65], color: "var(--beak)", bands: [{ color: "var(--rose)", shorter: 48, narrower: 0.8 }] },
  { count: 9, long: 590, half: 112, spread: 74, folded: [-82, -68], color: "var(--tan)", bands: [] },
];

function FeatherRow({ count, long, half, spread, folded: [from, to], color, bands, quill }: Row) {
  const middle = (count - 1) / 2;
  // The middle one lies on top of its neighbors.
  const order = [...Array(count).keys()].sort((a, b) => Math.abs(b - middle) - Math.abs(a - middle));
  return order.map((i) => {
    const part = i / (count - 1);
    const turns = {
      "--fanned": `${-spread + 2 * spread * part}deg`,
      "--folded": `${from + (to - from) * part}deg`,
      "--wait": `${Math.round(Math.abs(part - 0.5) * 120)}ms`,
    } as CSSProperties;
    return (
      <g key={i} className="feather" style={turns}>
        <path d={feather(long, half)} fill={color} stroke="var(--maroon)" strokeWidth={TAIL_LINE} strokeLinejoin="round" />
        {bands.map((b) => (
          <path key={b.color} d={feather(long - b.shorter, half * b.narrower)} fill={b.color} />
        ))}
        {quill && <path d={`M0 ${250 - long}V-300`} stroke="var(--maroon)" strokeWidth="9" strokeLinecap="round" />}
      </g>
    );
  });
}

/** The turkey and the ground it stands on. On a side that `ends`, the ground stops short, for the line to go on from there. */
function OnTheGround({ ends }: { ends?: "left" | "right" | "both" }) {
  const past = (side: "left" | "right", x: number) => (ends === side || ends === "both" ? "" : `H${x}`);
  return (
    <>
      <path d={`M${x(300)} ${y(820)}L${LEFT.x} ${LEFT.y}${LEFT_BEND}V${GROUND + 14}H${RIGHT.end}V${GROUND}C${RIGHT.x + 44} ${GROUND} ${RIGHT.x + 10} ${RIGHT.y + 34} ${RIGHT.x} ${RIGHT.y}L${x(620)} ${y(820)}Z`} fill="var(--beak)" />
      <g transform={`translate(${x(0)} ${y(0)}) scale(${TURKEY})`}>
        <Turkey />
      </g>
      <g fill="none" stroke="var(--maroon)" strokeWidth={LINE} strokeLinecap="round">
        <path d={`M${LEFT.above}L${LEFT.x} ${LEFT.y}${LEFT_BEND}${past("left", -PAST_THE_WINDOW)}`} />
        <path d={`M${RIGHT.above}L${RIGHT.x} ${RIGHT.y}${RIGHT_BEND}${past("right", PAST_THE_WINDOW)}`} />
      </g>
    </>
  );
}

const ALONE = "-300 -560 640 630";

/** Only the turkey, at the top of a page. The line goes on from its left. */
export function StandingTurkey() {
  return (
    <svg data-line-goes="left" viewBox={ALONE} className="relative z-1 block w-full overflow-visible" aria-hidden="true">
      <OnTheGround ends="left" />
    </svg>
  );
}

/** The turkey between corn and wheat, drawn to its measures. The line that runs under the section is their ground. */
export function CornOrWheat() {
  return (
    <svg viewBox="-640 -560 1280 630" className="relative block w-full overflow-visible" aria-hidden="true">
      <clipPath id="above-the-line">
        <path d={`M-700 -700H700V${GROUND}H-700Z`} />
      </clipPath>
      <g clipPath="url(#above-the-line)">
        <Corn at={-470} ground={GROUND} line={LINE} />
        <OnTheGround ends="both" />
        <Wheat at={508} ground={GROUND} line={LINE} />
      </g>
    </svg>
  );
}

/** Only the turkey, on top of a frame. */
export function FrameTurkey() {
  return (
    <svg viewBox={ALONE} className="block w-full overflow-visible" aria-hidden="true">
      <OnTheGround ends="both" />
    </svg>
  );
}

/** `ends`: where the line goes on from it, down the page. */
function WithTail({ isOpen, ends }: { isOpen: boolean; ends?: "right" }) {
  const aboveGround = useId();
  return (
    <svg data-line-goes={ends} data-open={isOpen} viewBox={`${-REACH} ${-REACH} ${2 * REACH} ${REACH + GROUND}`} className="relative z-1 block w-full overflow-visible" aria-hidden="true">
      <clipPath id={aboveGround}>
        <path d={`M-1100 -1100H1100V${GROUND}H-1100Z`} />
      </clipPath>
      <g clipPath={`url(#${aboveGround})`}>
        {TAIL.map((row) => (
          <FeatherRow key={row.count} {...row} />
        ))}
      </g>
      <OnTheGround ends={ends} />
    </svg>
  );
}

/**
 * The turkey of their logo with its tail: fanned while the office is open, folded while it's closed. Its outline runs on
 * into the ground, which is the edge of the section under it. What the tail says is always in words beside it. `alone`:
 * no line goes on from it, so its ground runs to both sides.
 */
export function Fan({ hours, alone }: { hours: WeekHours; alone?: boolean }) {
  const status = useOpen(hours);
  return <WithTail isOpen={status?.isOpen ?? false} ends={alone ? undefined : "right"} />;
}

/** Its tail opens as it arrives, for a thank-you. */
export const ThankfulFan = () => <WithTail isOpen />;
