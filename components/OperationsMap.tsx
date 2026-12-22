// The nine operations from the Secret Menu Index, drawn as a 3x3 seal grid.
// Status follows the Index: six still run in the standard curriculum under other names, two were cut, one is held back.
// Tiles with a video on /watch link to that section.
type Op = { n: string; name: string; glyph: string; gloss: string; status: "clinic" | "cut" | "held"; watch?: string };

const OPS: Op[] = [
  { n: "01", name: "Divination", glyph: "象", gloss: "image", status: "clinic", watch: "divination" },
  { n: "02", name: "Correspondence", glyph: "五味", gloss: "five flavours", status: "clinic", watch: "correspondence" },
  { n: "03", name: "Talismans", glyph: "符", gloss: "talisman", status: "cut", watch: "talismans" },
  { n: "04", name: "Energy work", glyph: "行氣", gloss: "circulate the qi", status: "clinic", watch: "energy-work" },
  { n: "05", name: "Gnosis", glyph: "存思", gloss: "visualisation", status: "clinic" },
  { n: "06", name: "Illumination", glyph: "養生", gloss: "nourishing life", status: "clinic" },
  { n: "07", name: "Banishing", glyph: "汗吐下", gloss: "the three doors", status: "clinic" },
  { n: "08", name: "Spirit work", glyph: "祝由", gloss: "ritual work by incantation", status: "cut", watch: "spirit-work" },
  { n: "09", name: "The ninth", glyph: "", gloss: "", status: "held" }
];

const STATUS = {
  clinic: "In your training, unlabelled",
  cut: "Cut from the curriculum",
  held: "Held back"
};

export default function OperationsMap() {
  return (
    <figure className="ops-map m-0">
      <ol className="ops-grid grid list-none grid-cols-1 gap-2 p-0">
        {OPS.map((op) => {
          const inner = (
            // Seal tiles: one per row in a narrow column, three across once the column (not the window) has room. Sizes: .ops-grid in globals.css.
            <span className="block">
              <span className="flex items-baseline justify-between gap-2">
              <span
                aria-hidden="true"
                className={`block min-h-[1.2em] whitespace-nowrap font-display text-2xl leading-tight min-[480px]:text-3xl ${
                  op.status === "cut" ? "text-cinnabar-400" : op.status === "held" ? "text-zinc-500" : "text-cream-100"
                }`}
              >
                {op.glyph || "?"}
              </span>
              <span className="text-sm tracking-[0.15em] text-gold-400">{op.n}</span>
              </span>
              <span className="block min-w-0">
                <span className="ops-name block font-display text-base font-semibold leading-snug text-cream-100 [overflow-wrap:normal] [word-break:keep-all] min-[480px]:text-base lg:text-lg">
                  {op.name}
                </span>
                {op.gloss ? <span className="block text-sm text-zinc-300 min-[480px]:text-base">{op.gloss}</span> : null}
                {/* The six clinic tiles share one status, said once in the caption; only cut and held tiles carry a line. */}
                {op.status !== "clinic" ? (
                  <span className={`mt-1 block text-sm ${op.status === "cut" ? "text-cinnabar-400" : "text-zinc-400"}`}>
                    {STATUS[op.status]}
                  </span>
                ) : null}
              </span>
            </span>
          );
          const box = `block h-full rounded-lg border px-3 py-3 no-underline min-[480px]:px-4 ${
            op.status === "cut" ? "border-cinnabar-600 bg-cinnabar-600/10" : "border-charcoal-800 bg-charcoal-950/60"
          }`;
          return (
            <li key={op.n} className="min-w-0">
              {op.watch ? (
                <a href={`/watch#${op.watch}`} className={`${box} hover:border-gold-400`}>
                  {inner}
                </a>
              ) : (
                <div className={box}>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-3 text-base text-zinc-400">
        The nine operations of the Secret Menu Index. Six still run in the standard curriculum under other names, two were cut, one is held
        back. Tiles with a lesson link to it. The Secret Menu works one operation per class.
      </figcaption>
    </figure>
  );
}
