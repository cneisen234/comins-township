"use client";

import { useEffect, useState } from "react";

/** One feather is 100 wide here. `VALLEY` is how far down two of the back row meet, behind one of the front row. */
const LINE = 8;
const HALF = 50;
const VALLEY = LINE / 2 + HALF;
const DROP = 40;
const TALL = VALLEY + DROP + 2;
const ABOUT = 104;

type Tip = { at: number; down: number; colors: [string, string, string] };

const BACK: Tip = { at: HALF, down: VALLEY, colors: ["var(--cream)", "var(--maroon)", "var(--beak)"] };
const FRONT: [string, string, string] = ["var(--beak)", "var(--rose)", "var(--tan)"];
const TIPS: Tip[] = [BACK, { at: 0, down: VALLEY + DROP, colors: FRONT }, { at: 2 * HALF, down: VALLEY + DROP, colors: FRONT }];

const round = ({ at, down }: Tip, r: number) => `M${at - r} ${TALL + LINE}V${down}A${r} ${r} 0 0 1 ${at + r} ${down}V${TALL + LINE}Z`;

/** The feather tips along the top of the footer, over the end of the page. The line comes down between two of them, whichever side it's on. */
export function FeatherEdge() {
  const [{ from, wide }, setFit] = useState({ from: 0, wide: ABOUT });

  useEffect(() => {
    const fit = () => {
      const side = lineSide();
      const between = document.documentElement.clientWidth - 2 * side;
      setFit({ from: side, wide: between / Math.max(1, Math.round(between / ABOUT)) });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <svg data-feathers className="absolute bottom-full left-0 -mb-px block w-full" height={(TALL * wide) / 100} aria-hidden="true">
      <pattern id="feather-tips" patternUnits="userSpaceOnUse" x={from} width={wide} height={(TALL * wide) / 100} viewBox={`0 0 100 ${TALL}`}>
        {TIPS.map((tip) => (
          <g key={tip.at}>
            <path d={round(tip, HALF)} fill={tip.colors[0]} stroke="var(--maroon)" strokeWidth={LINE} />
            <path d={round(tip, HALF * 0.76)} fill={tip.colors[1]} />
            <path d={round(tip, HALF * 0.52)} fill={tip.colors[2]} />
          </g>
        ))}
      </pattern>
      <rect width="100%" height="100%" fill="url(#feather-tips)" />
    </svg>
  );
}

/** How far down the feathers the line ends, where it meets one of the front row, as a part of their height. */
export const LINE_ENDS = (VALLEY + DROP - HALF) / TALL;

/** How far from the window's edge the line runs: in the middle of the page's own margin. */
export function lineSide(): number {
  const wrap = document.querySelector("[data-footer] .wrap");
  return wrap ? parseFloat(getComputedStyle(wrap).paddingLeft) / 2 : 0;
}
