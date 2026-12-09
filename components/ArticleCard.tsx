import type { WritingEntry } from "@/lib/content";

// Image card for one piece of writing on /writing.
// A row at every width (thumb left, text right): the Lane Z text column is 760px, too narrow for
// three stacked cards. Summary clamps to two lines on phones, three on wider screens.
// The kicker uses lz-cap, because the Lane Z frame hides .kicker inside article.mx-auto and readers
// need the chapter number to read in order.
export default function ArticleCard({ entry, kicker }: { entry: WritingEntry; kicker: string }) {
  return (
    <a
      href={`/${entry.slug}/`}
      className="group flex min-w-0 flex-row overflow-hidden rounded-lg border border-charcoal-800 bg-charcoal-950/70 no-underline hover:border-cinnabar-500/60"
    >
      {entry.cover ? (
        <div className="w-20 shrink-0 overflow-hidden bg-charcoal-900 min-[380px]:w-24 sm:w-52">
          <img
            src={entry.cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col p-3 min-[380px]:p-4 sm:p-6">
        <p className="lz-cap kicker-row m-0 text-[#d4ad5f]">{kicker}</p>
        <h3 className="display mt-1 text-xl leading-snug group-hover:text-cream-200 sm:mt-2 sm:text-2xl">{entry.title}</h3>
        <p className="card-summary mt-2 line-clamp-2 leading-relaxed text-zinc-300 sm:line-clamp-3">{entry.description}</p>
        <p className="mt-auto flex flex-wrap gap-x-2 pt-2 text-sm text-zinc-400 sm:pt-3">
          {entry.dateDisplay ? (
            <time dateTime={entry.date} className="whitespace-nowrap">{entry.dateDisplay}</time>
          ) : null}
          {entry.dateDisplay ? <span aria-hidden="true" className="hidden min-[400px]:inline">·</span> : null}
          <span className="whitespace-nowrap">{entry.minutes} min read</span>
        </p>
      </div>
    </a>
  );
}
