type Standing = { at: number; ground: number; line: number };

const THIN = 0.42;

/** An ear of corn on its stalk, outlined like the turkey. */
export function Corn({ at, ground, line }: Standing) {
  const thin = line * THIN;
  return (
    <g transform={`translate(${at} ${ground})`} stroke="var(--maroon)" strokeWidth={line} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 0V-190" fill="none" />
      <path d="M0 -40C-50 -60 -96 -110 -110 -190C-60 -176 -14 -130 0 -78" fill="var(--beak)" />
      <path d="M0 -20C50 -40 92 -84 108 -160C58 -148 14 -106 0 -58" fill="var(--beak)" />
      <clipPath id="ear">
        <path d="M0 -540C54 -500 72 -420 66 -330C62 -260 36 -200 0 -180C-36 -200 -62 -260 -66 -330C-72 -420 -54 -500 0 -540Z" />
      </clipPath>
      <path d="M0 -540C54 -500 72 -420 66 -330C62 -260 36 -200 0 -180C-36 -200 -62 -260 -66 -330C-72 -420 -54 -500 0 -540Z" fill="var(--cream)" />
      <g clipPath="url(#ear)" fill="none" strokeWidth={thin}>
        {[-500, -460, -420, -380, -340, -300, -260].map((y) => (
          <path key={y} d={`M-80 ${y - 14}Q0 ${y + 18} 80 ${y - 14}`} />
        ))}
        <path d="M0 -540V-180M-14 -540C-38 -440 -38 -300 -22 -180M14 -540C38 -440 38 -300 22 -180" />
      </g>
      <path d="M0 -168C-76 -186 -122 -262 -104 -392C-64 -350 -20 -270 0 -168Z" fill="var(--beak)" />
      <path d="M0 -168C76 -186 122 -262 104 -392C64 -350 20 -270 0 -168Z" fill="var(--beak)" />
    </g>
  );
}

const GRAIN = "M0 0C-34 -26 -36 -72 0 -104C36 -72 34 -26 0 0Z";

function Stalk({ line, turn, scale }: { line: number; turn: number; scale: number }) {
  return (
    <g transform={`rotate(${turn}) scale(${scale})`} strokeWidth={line / scale}>
      <path d="M0 0V-430" fill="none" />
      {[-250, -310, -370].map((y) => (
        <g key={y}>
          <path d={GRAIN} transform={`translate(-6 ${y}) rotate(-38)`} fill="var(--cream)" />
          <path d={GRAIN} transform={`translate(6 ${y}) rotate(38)`} fill="var(--cream)" />
        </g>
      ))}
      <path d={GRAIN} transform="translate(0 -420)" fill="var(--cream)" />
    </g>
  );
}

/** Three stalks of wheat, outlined like the turkey. */
export function Wheat({ at, ground, line }: Standing) {
  const fine = line * 0.75;
  return (
    <g transform={`translate(${at} ${ground})`} stroke="var(--maroon)" strokeLinejoin="round" strokeLinecap="round">
      <Stalk line={fine} turn={-17} scale={0.82} />
      <Stalk line={fine} turn={17} scale={0.82} />
      <Stalk line={fine} turn={0} scale={1} />
    </g>
  );
}
