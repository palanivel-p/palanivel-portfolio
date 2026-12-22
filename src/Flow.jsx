// Animated architecture diagram. `flow` is an array of columns, each an array
// of node labels. Renders a horizontal layout on wide screens and a vertical
// one on phones (switched in CSS).

const NODE_H = 34;

function layoutH(flow, captions) {
  const W = 560;
  const n = flow.length;
  const nodeW = n >= 4 ? 108 : 146;
  const colGap = (W - n * nodeW) / (n - 1);
  const gapY = 14;
  const maxRows = Math.max(...flow.map((c) => c.length));
  const bodyH = maxRows * NODE_H + (maxRows - 1) * gapY;
  const groups = flow.map((col, ci) => {
    const total = col.length * NODE_H + (col.length - 1) * gapY;
    const y0 = (bodyH - total) / 2;
    return col.map((label, ri) => ({
      label,
      x: ci * (nodeW + colGap),
      y: y0 + ri * (NODE_H + gapY),
      w: nodeW,
      h: NODE_H,
    }));
  });
  const caps = (captions || []).map((text, ci) => ({
    text,
    x: ci * (nodeW + colGap) + nodeW / 2,
    y: bodyH + 26,
  }));
  return { W, H: bodyH + (captions ? 34 : 0), groups, caps };
}

function layoutV(flow) {
  const W = 300;
  const gapX = 8;
  const gapY = 34;
  const groups = flow.map((row, ri) => {
    const w = row.length === 1 ? 150 : (W - (row.length - 1) * gapX) / row.length;
    const total = row.length * w + (row.length - 1) * gapX;
    const x0 = (W - total) / 2;
    return row.map((label, ci) => ({
      label,
      x: x0 + ci * (w + gapX),
      y: ri * (NODE_H + gapY),
      w,
      h: NODE_H,
    }));
  });
  return { W, H: flow.length * NODE_H + (flow.length - 1) * gapY, groups, caps: [] };
}

function edges(groups, vertical) {
  const out = [];
  for (let g = 0; g < groups.length - 1; g++) {
    const A = groups[g];
    const B = groups[g + 1];
    const pairs = [];
    if (A.length === B.length && A.length > 1) A.forEach((a, i) => pairs.push([a, B[i]]));
    else A.forEach((a) => B.forEach((b) => pairs.push([a, b])));
    for (const [a, b] of pairs) {
      let d;
      if (vertical) {
        const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y, my = (y1 + y2) / 2;
        d = `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
      } else {
        const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, mx = (x1 + x2) / 2;
        d = `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
      }
      out.push({ d, g });
    }
  }
  return out;
}

const DUR = 2.6;
const STEP = 0.65;

function Diagram({ flow, captions, core, vertical, label }) {
  const { W, H, groups, caps } = vertical ? layoutV(flow) : layoutH(flow, captions);
  const lines = edges(groups, vertical);
  const pad = 6;
  return (
    <svg
      className={`flow ${vertical ? "flow-v" : "flow-h"}`}
      viewBox={`${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}`}
      role="img"
      aria-label={label}
    >
      {lines.map((l, i) => (
        <path key={`e${i}`} className="flow-edge" d={l.d} />
      ))}
      {lines.map((l, i) => {
        // Each column of edges lags the previous one, so pulses travel left → right.
        const begin = `-${((DUR - ((l.g * STEP) % DUR)) % DUR).toFixed(2)}s`;
        return (
          // animateMotion translates from the origin, so the circle stays at 0,0.
          <circle key={`d${i}`} className="flow-dot" r="2.6" opacity="0">
            <animateMotion dur={`${DUR}s`} begin={begin} repeatCount="indefinite" path={l.d} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".45 0 .55 1" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur={`${DUR}s`} begin={begin} repeatCount="indefinite" />
          </circle>
        );
      })}
      {groups.map((col, gi) =>
        col.map((n) => (
          <g key={`${gi}-${n.label}`} className={`flow-node${gi === core ? " hl" : ""}`}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="9" />
            <text x={n.x + n.w / 2} y={n.y + n.h / 2} textAnchor="middle" dominantBaseline="central">
              {n.label}
            </text>
          </g>
        ))
      )}
      {caps.map((c) => (
        <text key={c.text} className="flow-cap" x={c.x} y={c.y} textAnchor="middle">
          {c.text}
        </text>
      ))}
    </svg>
  );
}

export default function Flow({ flow, captions, core, title }) {
  const label = `${title} architecture: ${flow.map((c) => c.join(", ")).join(" → ")}`;
  return (
    <div className="flow-box">
      <Diagram flow={flow} captions={captions} core={core} label={label} />
      <Diagram flow={flow} core={core} vertical label={label} />
    </div>
  );
}
