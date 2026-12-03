import { IconType } from "react-icons";

/*
 * Server Component — zero JavaScript.
 *
 * Was a Client Component purely to run framer-motion `whileInView` entrance
 * animations on every step icon and label (an IntersectionObserver per node).
 * The chain is a static layout, so those wrappers are removed and it renders
 * entirely on the server.
 */

export interface ProcessStep {
  icon: IconType;
  title: string;
  description: string;
}

interface DevelopmentProcessProps {
  steps: ProcessStep[];
}

/* ── Layout constants ── */
const CIRCLE = 110;
const SHADOW = 10;
const V_OFF = 28;
const H_STEP = 210;
const PAD = 12;
const CONN_H = 24;

export default function DevelopmentProcess({ steps }: DevelopmentProcessProps) {
  const N = steps.length;

  /* ── Derived dimensions ── */
  const W = PAD * 2 + SHADOW * 2 + CIRCLE + H_STEP * (N - 1);
  const H = SHADOW * 2 + CIRCLE + V_OFF * 2;
  const MID_Y = H / 2;

  /* ── Position helpers ── */
  const getCx = (i: number) => PAD + SHADOW + CIRCLE / 2 + i * H_STEP;
  const getCy = (i: number) => MID_Y + (i % 2 === 0 ? V_OFF : -V_OFF);

  const getConn = (i: number) => {
    const x1 = getCx(i) + CIRCLE / 2;
    const y1 = getCy(i);
    const x2 = getCx(i + 1) - CIRCLE / 2;
    const y2 = getCy(i + 1);

    // Control points for smooth wave
    const midX = (x1 + x2) / 2;
    const cp1x = x1 + (midX - x1) * 0.5;
    const cp1y = y1;
    const cp2x = x2 - (x2 - midX) * 0.5;
    const cp2y = y2;

    return { x1, y1, x2, y2, cp1x, cp1y, cp2x, cp2y };
  };

  return (
    <div className="w-full">
      {/* Desktop – Zigzag Chain */}
      <div className="hidden lg:flex justify-center py-24 overflow-hidden">
        <div className="relative flex-shrink-0" style={{ width: W, height: H }}>
          {/* Layer 0 : Shadow discs */}
          {steps.map((_, i) => {
            const isEdge = i === 0 || i === N - 1;
            return (
              <div
                key={`s${i}`}
                className={`absolute rounded-full ${
                  isEdge
                    ? "bg-gray-200/40 dark:bg-gray-700/30"
                    : "bg-orange-200/50 dark:bg-orange-900/25"
                }`}
                style={{
                  width: CIRCLE + SHADOW * 2,
                  height: CIRCLE + SHADOW * 2,
                  left: getCx(i) - CIRCLE / 2 - SHADOW,
                  top: getCy(i) - CIRCLE / 2 - SHADOW,
                  zIndex: 0,
                }}
              />
            );
          })}

          {/* Layer 5 : Wave connectors */}
          <svg
            className="absolute top-0 left-0 w-full h-full"
            style={{ zIndex: 5 }}
          >
            <defs>
              <linearGradient id="gradFirst" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop
                  offset="0%"
                  className="[stop-color:rgb(229,231,235)] dark:[stop-color:rgb(55,65,81)]"
                />
                <stop
                  offset="100%"
                  className="[stop-color:rgb(249,115,22)] dark:[stop-color:rgb(251,146,60)]"
                />
              </linearGradient>
              <linearGradient id="gradLast" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop
                  offset="0%"
                  className="[stop-color:rgb(249,115,22)] dark:[stop-color:rgb(251,146,60)]"
                />
                <stop
                  offset="100%"
                  className="[stop-color:rgb(229,231,235)] dark:[stop-color:rgb(55,65,81)]"
                />
              </linearGradient>
            </defs>
            {steps.slice(0, -1).map((_, i) => {
              const c = getConn(i);
              const isFirst = i === 0;
              const isLast = i === N - 2;
              const pathData = `M ${c.x1} ${c.y1} C ${c.cp1x} ${c.cp1y}, ${c.cp2x} ${c.cp2y}, ${c.x2} ${c.y2}`;

              const strokeColor = isFirst
                ? "url(#gradFirst)"
                : isLast
                  ? "url(#gradLast)"
                  : "rgb(249,115,22)";

              return (
                <path
                  key={`c${i}`}
                  d={pathData}
                  stroke={strokeColor}
                  strokeWidth={CONN_H}
                  strokeLinecap="round"
                  fill="none"
                  className={
                    !isFirst && !isLast ? "dark:stroke-orange-400" : ""
                  }
                />
              );
            })}
          </svg>

          {/* Layer 10 : Main circles */}
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEdge = i === 0 || i === N - 1;
            return (
              <div
                key={`m${i}`}
                className={`absolute rounded-full border-[7px] flex items-center justify-center ${
                  isEdge
                    ? "border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a0a0a]"
                    : "border-orange-500 dark:border-orange-400 bg-white dark:bg-[#0a0a0a]"
                }`}
                style={{
                  width: CIRCLE,
                  height: CIRCLE,
                  left: getCx(i) - CIRCLE / 2,
                  top: getCy(i) - CIRCLE / 2,
                  zIndex: 10,
                }}
              >
                <div>
                  <Icon
                    className={`text-[32px] ${
                      isEdge
                        ? "text-gray-400 dark:text-gray-500"
                        : "text-orange-400 dark:text-orange-500"
                    }`}
                  />
                </div>
              </div>
            );
          })}

          {/* Layer 20 : Labels */}
          {steps.map((step, i) => {
            const isTop = i % 2 !== 0;
            const isEdge = i === 0 || i === N - 1;
            const edgeY = isTop ? getCy(i) - CIRCLE / 2 : getCy(i) + CIRCLE / 2;

            const colorLabel = isEdge
              ? "text-gray-500 dark:text-gray-400"
              : "text-orange-600 dark:text-orange-400";
            const colorDotBorder = isEdge
              ? "border-gray-400 bg-gray-50 dark:border-gray-500 dark:bg-gray-800"
              : "border-orange-500 bg-orange-50 dark:border-orange-400 dark:bg-orange-950";
            const colorLine = isEdge
              ? "border-gray-300 dark:border-gray-600"
              : "border-orange-300 dark:border-orange-600";

            return (
              <div
                key={`l${i}`}
                className="absolute flex flex-col items-center"
                style={{
                  left: getCx(i),
                  transform: "translateX(-50%)",
                  zIndex: 20,
                  ...(isTop ? { bottom: H - edgeY + 6 } : { top: edgeY + 6 }),
                }}
              >
                {isTop ? (
                  <>
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.15em] text-center leading-tight mb-2 w-[150px] ${colorLabel}`}
                    >
                      {step.title}
                    </p>
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 ${colorDotBorder}`}
                    />
                    <div
                      className={`w-px h-5 border-l-[1.5px] border-dotted ${colorLine}`}
                    />
                  </>
                ) : (
                  <>
                    <div
                      className={`w-px h-5 border-l-[1.5px] border-dotted ${colorLine}`}
                    />
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 ${colorDotBorder}`}
                    />
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.15em] text-center leading-tight mt-2 w-[150px] ${colorLabel}`}
                    >
                      {step.title}
                    </p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet – Vertical Zigzag Chain */}
      <div className="lg:hidden flex justify-center py-16 overflow-hidden">
        {(() => {
          const N = steps.length;

          /* ── Layout constants (desktop transposed to vertical) ── */
          const CIRCLE = 110;
          const SHADOW = 10;
          const H_OFF = 28;
          const V_STEP = 210;
          const PAD = 12;
          const CONN_W = 24;

          const SVG_H = PAD * 2 + SHADOW * 2 + CIRCLE + V_STEP * (N - 1);
          const SVG_W = SHADOW * 2 + CIRCLE + H_OFF * 2 + 180; // circle band + label space both sides
          const MID_X = SVG_W / 2;

          const getCx = (i: number) => MID_X + (i % 2 === 0 ? -H_OFF : H_OFF);
          const getCy = (i: number) => PAD + SHADOW + CIRCLE / 2 + i * V_STEP;

          const getConn = (i: number) => {
            const x1 = getCx(i);
            const y1 = getCy(i) + CIRCLE / 2;
            const x2 = getCx(i + 1);
            const y2 = getCy(i + 1) - CIRCLE / 2;
            const midY = (y1 + y2) / 2;

            const cp1x = x1;
            const cp1y = y1 + (midY - y1) * 0.5;
            const cp2x = x2;
            const cp2y = y2 - (y2 - midY) * 0.5;
            return { x1, y1, x2, y2, cp1x, cp1y, cp2x, cp2y };
          };

          return (
            <div
              className="relative flex-shrink-0"
              style={{ width: SVG_W, height: SVG_H }}
            >
              {/* ── Layer 0: Shadow discs ── */}
              {steps.map((_, i) => {
                const isEdge = i === 0 || i === N - 1;
                return (
                  <div
                    key={`ms${i}`}
                    className={`absolute rounded-full ${
                      isEdge
                        ? "bg-gray-200/40 dark:bg-gray-700/30"
                        : "bg-orange-200/50 dark:bg-orange-900/25"
                    }`}
                    style={{
                      width: CIRCLE + SHADOW * 2,
                      height: CIRCLE + SHADOW * 2,
                      left: getCx(i) - CIRCLE / 2 - SHADOW,
                      top: getCy(i) - CIRCLE / 2 - SHADOW,
                      zIndex: 0,
                    }}
                  />
                );
              })}

              {/* ── Layer 5: Wave connectors ── */}
              <svg
                className="absolute top-0 left-0 w-full h-full"
                style={{ zIndex: 5 }}
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              >
                <defs>
                  <linearGradient
                    id="mobGradFirst"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      className="[stop-color:rgb(229,231,235)] dark:[stop-color:rgb(55,65,81)]"
                    />
                    <stop
                      offset="100%"
                      className="[stop-color:rgb(249,115,22)] dark:[stop-color:rgb(251,146,60)]"
                    />
                  </linearGradient>
                  <linearGradient
                    id="mobGradLast"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      className="[stop-color:rgb(249,115,22)] dark:[stop-color:rgb(251,146,60)]"
                    />
                    <stop
                      offset="100%"
                      className="[stop-color:rgb(229,231,235)] dark:[stop-color:rgb(55,65,81)]"
                    />
                  </linearGradient>
                </defs>

                {steps.slice(0, -1).map((_, i) => {
                  const c = getConn(i);
                  const isFirst = i === 0;
                  const isLast = i === N - 2;
                  const pathData = `M ${c.x1} ${c.y1} C ${c.cp1x} ${c.cp1y}, ${c.cp2x} ${c.cp2y}, ${c.x2} ${c.y2}`;
                  const strokeColor = isFirst
                    ? "url(#mobGradFirst)"
                    : isLast
                      ? "url(#mobGradLast)"
                      : "rgb(249,115,22)";

                  return (
                    <path
                      key={`mconn${i}`}
                      d={pathData}
                      stroke={strokeColor}
                      strokeWidth={CONN_W}
                      strokeLinecap="round"
                      fill="none"
                      className={
                        !isFirst && !isLast ? "dark:stroke-orange-400" : ""
                      }
                    />
                  );
                })}
              </svg>

              {/* ── Layer 10: Main circles ── */}
              {steps.map((step, i) => {
                const Icon = step.icon;
                const isEdge = i === 0 || i === N - 1;
                return (
                  <div
                    key={`mcircle${i}`}
                    className={`absolute rounded-full border-[7px] flex items-center justify-center ${
                      isEdge
                        ? "border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a0a0a]"
                        : "border-orange-500 dark:border-orange-400 bg-white dark:bg-[#0a0a0a]"
                    }`}
                    style={{
                      width: CIRCLE,
                      height: CIRCLE,
                      left: getCx(i) - CIRCLE / 2,
                      top: getCy(i) - CIRCLE / 2,
                      zIndex: 10,
                    }}
                  >
                    <div>
                      <Icon
                        className={`text-[32px] ${
                          isEdge
                            ? "text-gray-400 dark:text-gray-500"
                            : "text-orange-400 dark:text-orange-500"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}

              {/* ── Layer 20: Labels ── */}
              {steps.map((step, i) => {
                const isRight = i % 2 !== 0;
                const isEdge = i === 0 || i === N - 1;
                const cx = getCx(i);
                const cy = getCy(i);

                const labelX = isRight
                  ? cx - CIRCLE / 2 - 8
                  : cx + CIRCLE / 2 + 8;

                const colorLabel = isEdge
                  ? "text-gray-500 dark:text-gray-400"
                  : "text-orange-600 dark:text-orange-400";
                const colorDotBorder = isEdge
                  ? "border-gray-400 bg-gray-50 dark:border-gray-500 dark:bg-gray-800"
                  : "border-orange-500 bg-orange-50 dark:border-orange-400 dark:bg-orange-950";
                const colorLine = isEdge
                  ? "border-gray-300 dark:border-gray-600"
                  : "border-orange-300 dark:border-orange-600";

                return (
                  <div
                    key={`mlabel${i}`}
                    className={`absolute flex items-center gap-2 ${
                      isRight ? "flex-row-reverse" : "flex-row"
                    }`}
                    style={{
                      left: isRight ? 0 : labelX,
                      right: isRight ? SVG_W - labelX : undefined,
                      top: cy - 10,
                      zIndex: 20,
                      ...(isRight
                        ? {
                            right: 0,
                            left: undefined,
                            justifyContent: "flex-end",
                            paddingRight: SVG_W - labelX,
                          }
                        : {}),
                    }}
                  >
                    {/* Dotted line from circle edge */}
                    <div
                      className={`h-px w-5 border-t-[1.5px] border-dotted ${colorLine}`}
                    />
                    {/* Dot */}
                    <div
                      className={`w-2.5 h-2.5 rounded-full border-2 flex-shrink-0 ${colorDotBorder}`}
                    />
                    {/* Title */}
                    <p
                      className={`text-[11px] font-bold uppercase tracking-[0.15em] leading-tight w-[120px] ${colorLabel} ${
                        isRight ? "text-right" : "text-left"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
