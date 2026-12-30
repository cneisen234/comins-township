/** A toe of a track, like a patch of cloth: pointed at both ends. */
function toe(fromX: number, fromY: number, toX: number, toY: number, half: number): string {
  const [dx, dy] = [toX - fromX, toY - fromY];
  const long = Math.hypot(dx, dy);
  const [sideX, sideY] = [(-dy / long) * half, (dx / long) * half];
  const [x, y] = [fromX + dx * 0.6, fromY + dy * 0.6];
  return `M${fromX} ${fromY}L${x + sideX} ${y + sideY}L${toX} ${toY}L${x - sideX} ${y - sideY}Z`;
}

const TRACK = toe(59, 41, 95, 5, 5.6) + toe(59, 41, 68.5, 6, 4.6) + toe(59, 41, 94, 31.5, 4.6) + toe(61, 39, 51.5, 48.5, 2.6);

function Block({ at, cloth, track, middle }: { at: string; cloth: string; track: string; middle: string }) {
  return (
    <g transform={`translate(${at})`}>
      <rect width="100.5" height="100.5" fill={cloth} />
      {[0, 90, 180, 270].map((turn) => (
        <path key={turn} d={TRACK} fill={track} transform={`rotate(${turn} 50 50)`} />
      ))}
      <path d="M50 43L57 50L50 57L43 50Z" fill={middle} />
    </g>
  );
}

const LIGHT = { cloth: "var(--beak)", track: "var(--maroon)", middle: "var(--rose)" };
const DARK = { cloth: "var(--maroon)", track: "var(--cream)", middle: "var(--tan)" };

/** One block of it, as a patch of a quilt. */
export function TrackPatch({ dark }: { dark: boolean }) {
  return (
    <svg className="block h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Block at="0 0" {...(dark ? DARK : LIGHT)} />
    </svg>
  );
}

/** Turkey Tracks, the old quilt block, as a strip across the page. */
export function TurkeyTracks() {
  return (
    <svg className="block h-14 w-full" aria-hidden="true">
      <pattern id="turkey-tracks" patternUnits="userSpaceOnUse" width="112" height="112" viewBox="0 0 200 200">
        <Block at="0 0" {...LIGHT} />
        <Block at="100 0" {...DARK} />
        <Block at="0 100" {...DARK} />
        <Block at="100 100" {...LIGHT} />
      </pattern>
      <rect width="100%" height="100%" fill="url(#turkey-tracks)" />
    </svg>
  );
}
