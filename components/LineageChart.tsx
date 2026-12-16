// Teacher lines, drawn in the same seal style as the nine-operations map.
// Each line is a named person passing a named thing. Only add a line Zac has named.
type Node = { name: string; note: string; glyph?: string };

const LINES: { title: string; glyph: string; nodes: Node[] }[] = [
  {
    title: "Spiritual master",
    glyph: "師父",
    nodes: [
      {
        name: "Andrieh Vitimus",
        note: "Spiritual master: chaos magic, 巫 (Wu), Primordial Daoist ritual (道教方術, Daoist fangshu), 唐密 (Tangmi). Results Over Image Institute, where Zachary now teaches as a trainer."
      }
    ]
  },
  {
    title: "Daoist transmission",
    glyph: "茅山上清",
    nodes: [
      { name: "Jerry Alan Johnson", note: "Founder, International Institute of Medical Qigong. Ordained 正一 (Zhengyi) at Longhu Shan; 上清 (Shangqing) disciple through Maoshan." },
      {
        name: "Robert Youngs",
        note: "Medical Qigong teacher. Passed the 茅山上清 (Mao Shan Shangqing) transmission to Zachary before his death in 2020."
      }
    ]
  }
];

function Arrow() {
  return (
    <span aria-hidden="true" className="block py-1 text-center text-xl leading-none text-gold-400">
      ↓
    </span>
  );
}

export default function LineageChart() {
  return (
    <figure className="m-0">
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
        {LINES.map((line, li) => (
          <section key={line.title} className={`flex min-w-0 flex-col${li > 0 ? " max-[419px]:mt-6 max-[419px]:border-t max-[419px]:border-[#d4ad5f]/40 max-[419px]:pt-5" : ""}`} aria-label={line.title}>
            <p className="m-0 mb-2 text-xs uppercase tracking-[0.08em] text-gold-400 sm:text-sm sm:tracking-[0.15em]">
              <span lang="zh-Hant" className="mr-2 font-display text-lg normal-case tracking-normal text-cream-100">
                {line.glyph}
              </span>
              {line.title}
            </p>
            <ol className="m-0 flex list-none flex-col p-0">
              {line.nodes.map((node, i) => (
                <li key={node.name} className="min-w-0">
                  {i > 0 ? <Arrow /> : null}
                  <div className="rounded-lg border border-charcoal-800 bg-charcoal-950/60 p-4">
                    <span className="block font-display text-lg font-semibold text-cream-100 sm:text-xl">{node.name}</span>
                    <span className="mt-1 block text-sm text-zinc-300 sm:text-base">{node.note}</span>
                  </div>
                </li>
              ))}
            </ol>
            {/* Stacked on narrow phones, the first line's arrow would point into the second
                line as if one passed to the other. It only shows when the lines sit side by side. */}
            <span className={`mt-auto${li < LINES.length - 1 ? " max-[419px]:hidden" : ""}`}>
              <Arrow />
            </span>
          </section>
        ))}
      </div>
      <div className="rounded-lg border border-cinnabar-600 bg-cinnabar-600/10 p-4 text-center">
        <span className="block font-display text-2xl font-semibold text-cream-50">Zachary Lui</span>
        <span className="mt-1 block text-base text-zinc-200">
          <span lang="zh-Hant">巫</span> (Wu shaman) and Daoist folk priest by transmission
        </span>
      </div>
      <figcaption className="mt-3 text-base text-zinc-400">Two separate teacher lines that meet only at Zachary. Each arrow is a direct transmission.</figcaption>
    </figure>
  );
}
