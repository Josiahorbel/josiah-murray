import Link from "next/link";
import type { ReactNode } from "react";
import { Cta, CtaRow } from "@/components/Cta";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";

function windows(
  x: number,
  y: number,
  cols: number,
  rows: number,
  gapX = 7,
  gapY = 9,
) {
  const cells: ReactNode[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      cells.push(
        <rect
          key={`${x}-${y}-${row}-${col}`}
          x={x + col * gapX}
          y={y + row * gapY}
          width={3}
          height={4.5}
        />,
      );
    }
  }
  return cells;
}

function arches(x: number, y: number, count: number, step = 12, w = 7, h = 11) {
  return Array.from({ length: count }, (_, i) => {
    const left = x + i * step;
    const r = w / 2;
    return (
      <path
        key={`${x}-${y}-${i}`}
        d={`M${left} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0V${y + h}Z`}
      />
    );
  });
}

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      className="coverage-art"
      viewBox="0 100 240 140"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function HalifaxArt() {
  return (
    <Art>
      {/* Beacon Hill */}
      <path
        className="coverage-art-far"
        d="M0 196C28 176 52 150 86 146C118 142 132 168 160 166C190 164 206 138 240 132V300H0Z"
      />
      {/* Mill chimney */}
      <path className="coverage-art-mid" d="M196 300L199 128H209L212 300Z" />
      <rect className="coverage-art-mid" x="197" y="124" width="14" height="6" />
      {/* Square Chapel spire */}
      <path className="coverage-art-mid" d="M150 300V176L158 112L166 176V300Z" />
      <path className="coverage-art-mid" d="M146 300V190H170V300Z" />
      <path
        className="coverage-art-cut"
        d="M156 196V188a2 2 0 0 1 4 0V196ZM156 214V204a2 2 0 0 1 4 0V214Z"
      />
      {/* Halifax Minster */}
      <path
        className="coverage-art-near"
        d="M22 300V150H27V142H31V150H35V142H39V150H43V142H47V150H52V300Z"
      />
      <path className="coverage-art-near" d="M52 300V214L76 194L100 214V300Z" />
      <path
        className="coverage-art-cut"
        d="M29 178V166a3 3 0 0 1 6 0V178ZM39 178V166a3 3 0 0 1 6 0V178ZM32 214V200a5 5 0 0 1 10 0V214Z"
      />
      {/* Terraced houses */}
      <path
        className="coverage-art-mid"
        d="M100 300V222L112 210L124 222L136 210L148 222V300ZM170 300V218L182 206L194 218V300ZM212 300V214L226 202L240 214V300Z"
      />
      {/* The Piece Hall */}
      <rect className="coverage-art-front" x="58" y="236" width="182" height="64" />
      <rect className="coverage-art-front" x="54" y="232" width="186" height="5" />
      <g className="coverage-art-cut">
        {arches(64, 242, 14, 12.4, 7, 12)}
        {arches(64, 262, 14, 12.4, 7, 14)}
      </g>
      <rect className="coverage-art-cut" x="58" y="257" width="182" height="1.5" />
    </Art>
  );
}

function LeedsArt() {
  return (
    <Art>
      <g className="coverage-art-far">
        <rect x="0" y="170" width="34" height="130" />
        <rect x="70" y="140" width="30" height="160" />
        <rect x="150" y="150" width="34" height="150" />
        <rect x="206" y="160" width="34" height="140" />
      </g>
      {/* Bridgewater Place */}
      <path
        className="coverage-art-mid"
        d="M104 300V128C104 112 112 102 124 100C136 102 144 112 144 128V300Z"
      />
      <rect className="coverage-art-mid" x="123" y="88" width="2" height="14" />
      <g className="coverage-art-cut">
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x="108" y={124 + i * 9} width="32" height="2.5" />
        ))}
      </g>
      {/* Glass tower */}
      <path className="coverage-art-mid" d="M24 300V150L56 136V300Z" />
      <g className="coverage-art-cut">{windows(30, 156, 3, 12, 8, 10)}</g>
      {/* Leeds Town Hall */}
      <path
        className="coverage-art-near"
        d="M168 300V196H176V168H180V150C180 140 186 134 190 132C194 134 200 140 200 150V168H204V196H212V300Z"
      />
      <rect className="coverage-art-near" x="189" y="120" width="2" height="14" />
      <circle className="coverage-art-cut" cx="190" cy="178" r="5" />
      <rect className="coverage-art-near" x="150" y="214" width="90" height="86" />
      <g className="coverage-art-cut">
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={156 + i * 9.5} y="224" width="4" height="40" />
        ))}
      </g>
      {/* Foreground blocks */}
      <path
        className="coverage-art-front"
        d="M0 300V236H40V222H74V248H100V240H132V252H160V300Z"
      />
      <g className="coverage-art-cut">
        {windows(6, 244, 4, 5)}
        {windows(46, 230, 3, 6, 8)}
        {windows(106, 248, 3, 4, 8)}
      </g>
    </Art>
  );
}

function ManchesterArt() {
  return (
    <Art>
      <g className="coverage-art-far">
        <rect x="0" y="160" width="28" height="140" />
        <rect x="58" y="132" width="26" height="168" />
        <rect x="128" y="146" width="30" height="154" />
        <rect x="214" y="150" width="26" height="150" />
      </g>
      {/* Beetham Tower */}
      <path className="coverage-art-mid" d="M36 300V190H32V104H60V190H56V300Z" />
      <rect className="coverage-art-mid" x="32" y="96" width="18" height="8" />
      <g className="coverage-art-cut">
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x="36" y={110 + i * 8} width="20" height="2" />
        ))}
      </g>
      {/* Deansgate Square */}
      <g className="coverage-art-mid">
        <rect x="84" y="112" width="22" height="188" />
        <rect x="110" y="134" width="18" height="166" />
        <rect x="160" y="124" width="20" height="176" />
      </g>
      <g className="coverage-art-cut">
        {windows(88, 118, 3, 14, 6, 9)}
        {windows(114, 140, 2, 12, 7, 9)}
        {windows(164, 130, 2, 12, 8, 9)}
      </g>
      {/* Manchester Town Hall clock tower */}
      <path
        className="coverage-art-near"
        d="M190 300V186H194V170L203 136L212 170V186H216V300Z"
      />
      <circle className="coverage-art-cut" cx="203" cy="180" r="4.5" />
      <path className="coverage-art-near" d="M176 300V214L190 204V300ZM216 300V204L240 218V300Z" />
      <g className="coverage-art-cut">
        {arches(180, 226, 1, 0, 6, 14)}
        {arches(221, 226, 2, 10, 6, 14)}
        {arches(196, 200, 2, 9, 5, 12)}
        {arches(180, 252, 6, 10, 6, 14)}
      </g>
      {/* Warehouse and railway arches */}
      <path
        className="coverage-art-front"
        d="M0 300V238H18V228H22V238H62V246H120V236H124V246H176V300Z"
      />
      <g className="coverage-art-cut">
        {arches(6, 250, 13, 13, 8, 10)}
        {arches(6, 270, 9, 19, 12, 20)}
      </g>
    </Art>
  );
}

function tree(x: number, y: number, s = 1) {
  return (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-5" r="5" />
      <rect x="-0.8" y="-1" width="1.6" height="5" />
    </g>
  );
}

function WestYorkshireArt() {
  return (
    <Art>
      {/* Fields */}
      <g className="coverage-art-far">
        <path d="M0 120L62 104L84 150L20 176L0 170Z" />
        <path d="M150 96L240 110V170L168 158Z" />
        <path d="M10 230L70 214L92 270L30 300H0V236Z" />
        <path d="M150 236L214 220L240 246V300H160Z" />
      </g>
      {/* Contours */}
      <g className="coverage-art-line">
        <path d="M8 160C14 140 30 138 36 124C42 112 62 118 66 134C70 148 58 150 52 162C44 176 22 172 8 160Z" />
        <path d="M22 154C26 144 36 142 40 132C44 124 56 128 56 138C56 146 48 148 44 156C40 162 28 160 22 154Z" />
        <path d="M160 140C166 124 182 128 192 116C204 104 226 112 230 128C234 144 214 142 204 150C190 160 156 154 160 140Z" />
        <path d="M176 138C182 130 192 132 198 124C206 116 220 122 220 132C220 140 208 138 200 144C192 148 174 144 176 138Z" />
        <path d="M166 270C170 252 188 256 196 244C206 232 228 242 228 258C228 272 212 274 204 284C194 294 164 286 166 270Z" />
        <path d="M180 268C184 258 194 260 200 252C206 246 218 252 216 262C214 270 204 270 200 276C194 282 178 276 180 268Z" />
      </g>
      {/* Field boundaries */}
      <g className="coverage-art-line">
        <path d="M0 196L58 184L96 206L140 196L190 210L240 198" />
        <path d="M58 184L62 104" />
        <path d="M140 196L150 96" />
        <path d="M96 206L92 270" />
        <path d="M190 210L214 220" />
      </g>
      {/* River */}
      <path
        className="coverage-art-river"
        d="M118 92C104 118 128 136 116 160C104 184 132 200 124 226C116 252 140 270 132 300"
      />
      {/* Road */}
      <path
        className="coverage-art-road"
        d="M-4 214C40 206 70 236 110 230C150 224 170 186 244 184"
      />
      <path
        className="coverage-art-road"
        d="M110 230C104 256 120 276 112 304"
      />
      {/* Village */}
      <g className="coverage-art-near">
        <path d="M136 214h10v8h-10ZM148 208h9v8h-9ZM138 200h8v7h-8ZM158 216h9v7h-9Z" />
        <path d="M62 244h9v7h-9ZM74 248h8v7h-8ZM66 256h8v6h-8Z" />
      </g>
      <g className="coverage-art-mid">
        {tree(84, 176)}
        {tree(94, 182, 0.8)}
        {tree(76, 186, 0.7)}
        {tree(206, 176, 0.9)}
        {tree(218, 170)}
        {tree(196, 170, 0.7)}
        {tree(30, 270)}
        {tree(42, 276, 0.8)}
        {tree(24, 282, 0.7)}
        {tree(150, 268, 0.8)}
      </g>
      {/* Pin */}
      <path
        className="coverage-art-front"
        d="M110 230C104 220 100 214 100 208a10 10 0 0 1 20 0C120 214 116 220 110 230Z"
      />
      <circle className="coverage-art-cut" cx="110" cy="208" r="3.5" />
    </Art>
  );
}

const areas = [
  {
    id: "halifax",
    name: "Halifax",
    description:
      "Experienced videographer available to hire in Halifax, with cameras, lighting and a drone.",
    Art: HalifaxArt,
  },
  {
    id: "leeds",
    name: "Leeds",
    description:
      "Experienced videographer available to hire in Leeds, with cameras, lighting and a drone.",
    Art: LeedsArt,
  },
  {
    id: "manchester",
    name: "Manchester",
    description:
      "Commercial videographer available to hire in Manchester. Cameras, lighting, a drone and crew can be included.",
    Art: ManchesterArt,
  },
  {
    id: "west-yorkshire",
    name: "West Yorkshire",
    description:
      "Experienced videographer available to hire across West Yorkshire, with cameras, lighting and a drone.",
    Art: WestYorkshireArt,
  },
] as const;

export function CoverageAreas() {
  return (
    <Reveal as="section" className="coverage coverage-areas" variant="fade-up">
      <h2 className="coverage-title">
        <TypeIn as="span" text="Where my videography covers." />
      </h2>
      <ul className="coverage-grid">
        {areas.map(({ id, name, description, Art: AreaArt }) => (
          <li key={id} className={`coverage-card is-${id}`}>
            <AreaArt />
            <div className="coverage-copy">
              <h3 className="coverage-name">
                <Link
                  className="coverage-link coverage-area-link"
                  href={`/videographer/${id}`}
                  aria-label={`Videography in ${name}`}
                >
                  {name}
                </Link>
              </h3>
              <p className="coverage-description">{description}</p>
            </div>
          </li>
        ))}
      </ul>
      <CtaRow align="center" className="is-end">
        <Cta />
        <Cta action="availability" tone="yellow" />
      </CtaRow>
    </Reveal>
  );
}
