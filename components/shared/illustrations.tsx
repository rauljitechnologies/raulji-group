import { cn } from "@/lib/utils";

/**
 * Drawn scenes, in the colours of whichever page they sit on (`th-*` tokens).
 * This project's own artwork, made for the client on 2027-01-02. Decorative:
 * the text beside each says what it shows, so they are hidden from screen
 * readers. People are plain shapes and stand for nobody.
 */

function Person({ x, y, s = 1, body = "fill-th-deep" }: { x: number; y: number; s?: number; body?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className={body} d="M-36 92c0-34 14-54 36-54s36 20 36 54z" />
      <path className="fill-white" d="M-9 39 0 55l9-16z" />
      <circle className="fill-[#d9a27c]" cy="14" r="20" />
      <path className="fill-th-ink" d="M-20 12C-22-10 22-12 20 12 12 4-8 2-20 12z" />
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect className="fill-th-deeper" x="-3" y="-30" width="6" height="30" />
      <circle className="fill-th-panel" cy="-46" r="26" />
      <circle className="fill-th-panel2" cx="-8" cy="-52" r="14" />
    </g>
  );
}

const Ground = () => <rect className="fill-th-deep" y="316" width="640" height="44" />;
const Sun = ({ x = 500, y = 92 }) => <circle className="fill-th-accent" opacity=".55" cx={x} cy={y} r="42" />;

function Windows({ x, y, cols, rows, lit = 3 }: { x: number; y: number; cols: number; rows: number; lit?: number }) {
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect
          key={i}
          className={i % lit === 0 ? "fill-th-accent" : "fill-th-on"}
          x={x + (i % cols) * 26}
          y={y + Math.floor(i / cols) * 30}
          width="14"
          height="18"
          rx="2"
        />
      ))}
    </>
  );
}

/** A company: an office building, and its ownership divided into shares. */
function Company() {
  return (
    <>
      <Sun x={92} y={84} />
      <rect className="fill-th-mid2" x="96" y="150" width="92" height="166" />
      <Windows x={112} y={168} cols={3} rows={4} lit={4} />
      <rect className="fill-th-deep" x="176" y="74" width="150" height="242" rx="4" />
      <Windows x={196} y={96} cols={5} rows={6} />
      <rect className="fill-th-deeper" x="234" y="280" width="34" height="36" />
      <rect className="fill-white" x="372" y="92" width="200" height="164" rx="16" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          className={i < 5 ? "fill-th-deep" : i < 9 ? "fill-th-accent" : "fill-th-tint2"}
          x={392 + (i % 4) * 42}
          y={112 + Math.floor(i / 4) * 42}
          width="34"
          height="34"
          rx="7"
        />
      ))}
      <Ground />
      <Tree x={60} y={316} />
      <Tree x={604} y={316} s={0.9} />
      <path className="stroke-th-link" d="M326 176h46" strokeWidth="3" strokeDasharray="5 6" />
    </>
  );
}

/** An LLP: partners behind a shield. */
function Llp() {
  return (
    <>
      <Sun />
      <rect className="fill-th-tint2" x="70" y="96" width="120" height="220" rx="4" />
      <rect className="fill-th-tint2" x="450" y="130" width="130" height="186" rx="4" />
      <Person x={190} y={170} s={1.55} />
      <Person x={450} y={170} s={1.55} body="fill-th-mid2" />
      <path className="fill-white" d="M320 66c34 24 62 28 88 30 0 92-22 148-88 182-66-34-88-90-88-182 26-2 54-6 88-30z" />
      <path className="fill-th-deep" d="M320 88c28 18 50 22 70 24-2 76-20 118-70 146-50-28-68-70-70-146 20-2 42-6 70-24z" />
      <path className="stroke-th-accent" d="m288 172 24 25 42-50" fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <Ground />
    </>
  );
}

/** A partnership: two people and the deed between them. */
function Partnership() {
  return (
    <>
      <Sun x={320} y={74} />
      <Person x={142} y={148} s={1.6} />
      <Person x={498} y={148} s={1.6} body="fill-th-mid2" />
      <rect className="fill-white" x="246" y="92" width="148" height="176" rx="12" />
      <rect className="fill-th-deep" x="268" y="116" width="78" height="10" rx="5" />
      {[142, 162, 182].map((y) => (
        <rect key={y} className="fill-th-tint2" x="268" y={y} width="104" height="8" rx="4" />
      ))}
      <path className="stroke-th-link" d="M268 236c8-16 14 10 22-4s10 6 20-2" fill="none" strokeWidth="3" strokeLinecap="round" />
      <path className="stroke-th-link" d="M334 236c6-12 12 8 18-4s10 6 18 0" fill="none" strokeWidth="3" strokeLinecap="round" />
      <rect className="fill-th-deeper" x="60" y="286" width="520" height="18" rx="6" />
      <Ground />
    </>
  );
}

/** A proprietorship: one owner and one shop. */
function Shop({ owner = true }: { owner?: boolean }) {
  return (
    <>
      <Sun x={540} y={84} />
      <rect className="fill-white" x="150" y="128" width="300" height="188" />
      <rect className="fill-th-deep" x="138" y="82" width="324" height="40" rx="6" />
      <rect className="fill-th-accent" x="230" y="97" width="140" height="10" rx="5" />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          className={i % 2 ? "fill-white" : "fill-th-panel"}
          d={`M${138 + i * 40.5} 122h40.5v34a20.25 18 0 0 1-40.5 0z`}
        />
      ))}
      <rect className="fill-th-mid2" x="172" y="190" width="120" height="126" rx="4" />
      <rect className="fill-th-on" x="182" y="200" width="46" height="106" rx="2" />
      <rect className="fill-th-on" x="236" y="200" width="46" height="106" rx="2" />
      <rect className="fill-th-tint" x="312" y="190" width="118" height="74" rx="4" />
      {[326, 354, 382, 406].map((x, i) => (
        <rect key={x} className={i % 2 ? "fill-th-accent" : "fill-th-deep"} x={x} y={222 - i * 4} width="16" height={42 + i * 4} rx="3" />
      ))}
      <Ground />
      {owner ? <Person x={520} y={178} s={1.5} /> : null}
      <Tree x={84} y={316} />
    </>
  );
}

/** Compliance: a year of filings, some of them ticked. */
function Calendar() {
  return (
    <>
      <rect className="fill-white" x="150" y="62" width="300" height="242" rx="18" />
      <path className="fill-th-deep" d="M150 80a18 18 0 0 1 18-18h264a18 18 0 0 1 18 18v34H150z" />
      {[210, 300, 390].map((x) => (
        <rect key={x} className="fill-th-accent" x={x - 5} y="46" width="10" height="34" rx="5" />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 172 + (i % 4) * 66;
        const y = 132 + Math.floor(i / 4) * 54;
        const done = [1, 4, 6, 9].includes(i);
        return (
          <g key={i}>
            <rect className={done ? "fill-th-deep" : "fill-th-tint"} x={x} y={y} width="58" height="44" rx="8" />
            {done ? (
              <path className="stroke-th-accent" d={`m${x + 19} ${y + 22} 8 8 14-16`} fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
          </g>
        );
      })}
      <g transform="rotate(7 520 220)">
        <rect className="fill-th-panel" x="474" y="140" width="96" height="134" rx="10" />
        <rect className="fill-white" x="484" y="154" width="76" height="110" rx="6" />
        {[172, 190, 208, 226].map((y) => (
          <rect key={y} className="fill-th-tint2" x="496" y={y} width="52" height="7" rx="3.5" />
        ))}
      </g>
      <Person x={84} y={180} s={1.48} />
      <Ground />
    </>
  );
}

/** Insurance: an umbrella over a business. */
function Umbrella() {
  return (
    <>
      <g transform="translate(112 92) scale(.68)">
        <Shop owner={false} />
      </g>
      <rect className="fill-th-deep" y="306" width="640" height="54" />
      <path className="fill-th-deep" d="M76 158C90 62 196 22 318 22s228 40 242 136c-30-24-62-24-82 0-22-24-56-24-80 0-24-26-58-26-80 0-22-26-56-26-80 0-24-24-58-24-80 0-20-24-52-24-82 0z" />
      <path className="fill-th-panel2" d="M238 158c4-62 30-112 80-136 50 24 76 74 80 136-24-26-58-26-80 0-22-26-56-26-80 0z" />
      <path className="stroke-th-deeper" d="M318 10v14" strokeWidth="6" strokeLinecap="round" />
      <path className="stroke-th-accent" d="M40 60v22M92 24v22M560 40v22M604 84v22M28 130v22" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

/** GST: goods going from one state to another, with a tax invoice. */
function Truck() {
  return (
    <>
      <Sun x={110} y={80} />
      <rect className="fill-th-tint2" x="36" y="170" width="120" height="146" />
      <path className="fill-th-mid2" d="M28 170h136l-20-34H48z" />
      <rect className="fill-th-deep" x="74" y="236" width="44" height="80" />
      <rect className="fill-th-deep" x="206" y="150" width="210" height="130" rx="8" />
      <rect className="fill-th-accent" x="226" y="206" width="92" height="12" rx="6" />
      <path className="fill-th-panel" d="M424 190h62c16 0 22 8 28 22l14 34v34H424z" />
      <path className="fill-th-on" d="M444 206h38c8 0 12 4 15 12l9 22h-62z" />
      <rect className="fill-th-deeper" x="206" y="276" width="322" height="12" />
      {[262, 372, 478].map((x) => (
        <g key={x}>
          <circle className="fill-th-ink" cx={x} cy="294" r="25" />
          <circle className="fill-th-on" cx={x} cy="294" r="10" />
        </g>
      ))}
      <Ground />
      <path className="stroke-th-accent" d="M0 340h640" strokeWidth="4" strokeDasharray="30 22" />
      <path className="stroke-th-link" d="M566 120v196" strokeWidth="4" strokeDasharray="8 9" />
      <g transform="rotate(-5 490 90)">
        <rect className="fill-white" x="440" y="36" width="92" height="116" rx="8" />
        <rect className="fill-th-deep" x="454" y="52" width="44" height="9" rx="4.5" />
        {[74, 90, 106].map((y) => (
          <rect key={y} className="fill-th-tint2" x="454" y={y} width="64" height="7" rx="3.5" />
        ))}
        <rect className="fill-th-accent" x="490" y="126" width="28" height="11" rx="4" />
      </g>
    </>
  );
}

/** Technology: a screen, a phone and what connects them. */
function Screens() {
  return (
    <>
      <rect className="fill-th-deeper" x="128" y="62" width="330" height="214" rx="14" />
      <rect className="fill-white" x="140" y="74" width="306" height="190" rx="6" />
      <rect className="fill-th-deep" x="140" y="74" width="72" height="190" />
      {[96, 118, 140, 162].map((y, i) => (
        <rect key={y} className={i === 1 ? "fill-th-accent" : "fill-th-mid2"} x="152" y={y} width="48" height="10" rx="5" />
      ))}
      <rect className="fill-th-tint" x="228" y="92" width="96" height="60" rx="8" />
      <rect className="fill-th-tint" x="334" y="92" width="96" height="60" rx="8" />
      <path className="stroke-th-link" d="m238 138 20-16 18 8 36-26" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="stroke-th-accent" cx="382" cy="122" r="17" fill="none" strokeWidth="9" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} className={i % 2 ? "fill-th-panel2" : "fill-th-deep"} x={232 + i * 34} y={244 - [36, 52, 44, 66, 58, 76][i]!} width="20" height={[36, 52, 44, 66, 58, 76][i]} rx="4" />
      ))}
      <rect className="fill-th-deeper" x="270" y="276" width="46" height="28" />
      <rect className="fill-th-deeper" x="226" y="300" width="134" height="16" rx="6" />
      <rect className="fill-th-deeper" x="480" y="138" width="92" height="170" rx="16" />
      <rect className="fill-white" x="488" y="150" width="76" height="146" rx="8" />
      <rect className="fill-th-panel" x="498" y="162" width="56" height="46" rx="6" />
      {[222, 238].map((y) => (
        <rect key={y} className="fill-th-tint2" x="498" y={y} width="56" height="8" rx="4" />
      ))}
      <rect className="fill-th-accent" x="498" y="264" width="56" height="18" rx="9" />
      <Ground />
      <Tree x={74} y={316} s={1.1} />
    </>
  );
}

/** Vadodara: the Laxmi Vilas Palace, simplified. */
function Palace() {
  const arch = (x: number, y: number, w: number, h: number) =>
    `M${x} ${y + h}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`;
  const dome = (x: number, y: number, r: number) => (
    <g key={`${x}-${y}`}>
      <path className="fill-th-panel" d={`M${x - r} ${y}c0-${r * 1.1} ${r * 0.7}-${r * 1.1} ${r}-${r * 1.7} ${r * 0.3} ${r * 0.6} ${r} ${r * 0.6} ${r} ${r * 1.7}z`} />
      <path className="stroke-th-accent" d={`M${x} ${y - r * 1.65}v-${r * 0.55}`} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <Sun x={532} y={86} />
      <rect className="fill-th-tint2" x="92" y="212" width="456" height="104" />
      {[108, 146, 184, 396, 434, 472, 510].map((x) => (
        <path key={x} className="fill-th-deep" d={arch(x, 240, 24, 76)} />
      ))}
      <rect className="fill-th-mid2" x="84" y="202" width="472" height="12" />
      <rect className="fill-th-tint2" x="226" y="162" width="160" height="154" />
      {[242, 284, 326].map((x) => (
        <path key={x} className="fill-th-deep" d={arch(x, 226, 34, 90)} />
      ))}
      {[246, 276, 306, 336].map((x) => (
        <path key={x} className="fill-th-mid2" d={arch(x, 176, 18, 34)} />
      ))}
      <rect className="fill-th-mid2" x="218" y="154" width="176" height="10" />
      {dome(306, 154, 40)}
      <rect className="fill-th-tint2" x="404" y="92" width="46" height="112" />
      <path className="fill-th-deep" d={arch(417, 112, 20, 42)} />
      <rect className="fill-th-mid2" x="398" y="86" width="58" height="9" />
      {dome(427, 86, 23)}
      <rect className="fill-th-tint2" x="160" y="140" width="38" height="64" />
      <path className="fill-th-deep" d={arch(171, 154, 16, 34)} />
      {dome(179, 140, 19)}
      {dome(106, 202, 16)}
      {dome(534, 202, 16)}
      <Ground />
      <Tree x={50} y={316} s={1.1} />
      <Tree x={598} y={316} s={1.2} />
      <path className="fill-th-accent" opacity=".5" d="M284 316h44l34 44H250z" />
    </>
  );
}

/** Questions: two founders, and what they want to ask. */
function Questions() {
  return (
    <>
      <Sun x={560} y={70} />
      <rect className="fill-white" x="92" y="40" width="210" height="76" rx="20" />
      <path className="fill-white" d="M168 112h34l-14 30z" />
      {[60, 80].map((y, i) => (
        <rect key={y} className={i ? "fill-th-tint2" : "fill-th-deep"} x="114" y={y} width={i ? 120 : 160} height="9" rx="4.5" />
      ))}
      <rect className="fill-th-deep" x="346" y="82" width="206" height="76" rx="20" />
      <path className="fill-th-deep" d="M432 154h34l-20 30z" />
      {[104, 124].map((y, i) => (
        <rect key={y} className={i ? "fill-th-on3" : "fill-white"} x="368" y={y} width={i ? 110 : 150} height="9" rx="4.5" />
      ))}
      <circle className="fill-th-accent" cx="322" cy="62" r="24" />
      <path className="stroke-white" d="M314 56c0-11 17-11 17 0 0 7-8 7-8 14m0 7v1" fill="none" strokeWidth="5" strokeLinecap="round" />
      <Person x={186} y={150} s={1.6} />
      <Person x={446} y={186} s={1.3} body="fill-th-mid2" />
      <rect className="fill-th-deeper" x="60" y="292" width="520" height="20" rx="6" />
      <path className="fill-th-on3" d="M276 292l12-58h86l12 58z" />
      <rect className="fill-th-accent" x="524" y="262" width="26" height="30" rx="5" />
      <Ground />
    </>
  );
}

const SCENES = {
  "pvt-registration": Company,
  "llp-registration": Llp,
  "partnership-registration": Partnership,
  "proprietorship-registration": Shop,
  calendar: Calendar,
  umbrella: Umbrella,
  truck: Truck,
  screens: Screens,
  palace: Palace,
  questions: Questions,
} as const;

export type SceneName = keyof typeof SCENES;

/** Which scene belongs to a page, by service slug. */
export const SERVICE_SCENE: Record<string, SceneName> = {
  "pvt-compliance": "calendar",
  "llp-compliance": "calendar",
  insurance: "umbrella",
  it: "screens",
  digital: "screens",
};

export function Illustration({ name, className }: { name: SceneName; className?: string }) {
  const Scene = SCENES[name];
  return (
    <svg
      viewBox="0 0 640 360"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
      className={cn("block aspect-[16/9] w-full rounded-[1.125rem] bg-th-tint", className)}
    >
      <Scene />
    </svg>
  );
}
