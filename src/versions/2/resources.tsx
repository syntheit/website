"use client";

import { useRef, useState, type ComponentType, type RefObject } from "react";
import { Turn } from "@/components/stripes";
import { Page } from "@/components/ui/page";
import { SmartLink } from "@/components/ui/smart-link";
import { button, h1, h2, prose, titleTop } from "@/components/ui/text-styles";
import { resources as content } from "@/content/resources";
import { contact } from "@/content/site";
import { ALL_RESOURCES } from "@/lib/resources";
import { cn } from "@/lib/utils";
import {
  Books,
  Newspaper,
  OldLaptop,
  Television,
  Trabant,
  type DrawingProps,
} from "./drawings";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { CloseIcon } from "./panel";
import { useCopy } from "./use-copy";
import { categoryName, useResources, type Resource } from "./use-resources";

interface Shelved {
  id: string;
  Drawing: ComponentType<DrawingProps>;
  /** How tall it stands on the shelf, on phones and from 1024px. */
  size: string;
  /** Its place on the two shelves of a phone. */
  place: string;
}

/** The five biggest categories. The other nine are under them in a list. */
const SHELF: Shelved[] = [
  {
    id: "wikipedia",
    Drawing: Books,
    size: "h-[84px] md:h-[110px] lg:h-[168px]",
    place: "col-span-3",
  },
  {
    id: "youtube",
    Drawing: Television,
    size: "h-[96px] md:h-[120px] lg:h-[186px]",
    place: "col-span-3",
  },
  {
    id: "articles",
    Drawing: Newspaper,
    size: "h-[76px] md:h-[98px] lg:h-[150px]",
    place: "col-span-2",
  },
  {
    id: "technology",
    Drawing: OldLaptop,
    size: "h-[72px] md:h-[92px] lg:h-[140px]",
    place: "col-span-2",
  },
  {
    id: "travel",
    Drawing: Trabant,
    size: "h-[40px] md:h-[58px] lg:h-[92px]",
    place: "col-span-2",
  },
];

const DRAWINGS: Partial<Record<string, ComponentType<DrawingProps>>> =
  Object.fromEntries(SHELF.map(({ id, Drawing }) => [id, Drawing]));

/** The rest, biggest first, with the odds and ends last. */
const SIZE = (id: string) =>
  id === "random" ? 0 : ALL_RESOURCES.filter((r) => r.category === id).length;
const OTHERS = [...new Set(ALL_RESOURCES.map((r) => r.category))]
  .filter((id) => !(id in DRAWINGS))
  .sort((a, b) => SIZE(b) - SIZE(a));

interface Choice {
  id: string;
  count: number;
  isActive: boolean;
  onChoose: (id: string) => void;
}

function ShelfItem({
  item: { id, Drawing, size, place },
  count,
  isActive,
  onChoose,
}: Choice & { item: Shelved }) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onChoose(id)}
      className={cn(
        "group relative flex cursor-pointer flex-col items-center justify-end",
        place,
      )}
    >
      <Drawing
        preserveAspectRatio="xMidYMax meet"
        className={cn(size, "w-auto max-w-[92%]")}
      />
      <span
        className={cn(
          "flex min-h-11 w-full items-center justify-center gap-x-1.5 px-1 text-[min(0.9375rem,3.9vw)] font-medium underline-offset-4 group-hover:underline md:text-[1.0625rem] lg:min-h-14",
          isActive && "bg-foreground text-card",
        )}
      >
        {categoryName(id)}
        <span
          className={cn("tabular-nums", !isActive && "text-muted-foreground")}
        >
          {count}
        </span>
      </span>
    </button>
  );
}

function ListItem({ id, count, isActive, onChoose }: Choice) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={isActive}
        onClick={() => onChoose(id)}
        className={cn(
          "flex min-h-11 cursor-pointer items-center gap-1.5 px-2 text-[0.9375rem] font-medium underline-offset-4 hover:underline md:text-[1.0625rem]",
          isActive && "bg-foreground text-card",
        )}
      >
        {categoryName(id)}
        <span
          className={cn("tabular-nums", !isActive && "text-muted-foreground")}
        >
          {count}
        </span>
      </button>
    </li>
  );
}

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function CopyLink({
  resource,
  copy,
  isCopied,
}: {
  resource: Resource;
  copy: (text: string, button: HTMLElement) => void;
  isCopied: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={`${content.copyLink}: ${resource.title}`}
      onClick={(event) => copy(resource.url, event.currentTarget)}
      className="hover:text-rust min-h-11 min-w-[72px] shrink-0 cursor-pointer text-left font-medium underline decoration-1 underline-offset-4 md:text-right"
    >
      {isCopied ? contact.copied : content.copyLink}
    </button>
  );
}

function Topics({
  topics,
  onChoose,
}: {
  topics: string[];
  onChoose: (topic: string) => void;
}) {
  return topics.slice(0, 3).map((topic) => (
    <button
      key={topic}
      type="button"
      onClick={() => onChoose(topic)}
      className="hover:text-rust relative min-h-11 max-w-full cursor-pointer text-left [overflow-wrap:anywhere] underline-offset-4 after:absolute after:-inset-x-2.5 after:inset-y-0 hover:underline max-md:nth-3:hidden lg:min-h-8"
    >
      {topic.replaceAll("-", " ")}
    </button>
  ));
}

interface RowProps {
  resource: Resource;
  onTopic: (topic: string) => void;
  copy: (text: string, button: HTMLElement) => void;
  isCopied: boolean;
}

function Row({ resource, onTopic, copy, isCopied }: RowProps) {
  return (
    <li className="bg-card">
      <div className="px-gutter max-w-shell mx-auto grid gap-x-10 pt-4 pb-1.5 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)_minmax(0,3fr)] lg:pt-5 lg:pb-3.5">
        <h3 className="font-serif text-[1.25rem] leading-[1.2] font-bold text-pretty [overflow-wrap:anywhere] lg:text-[1.5625rem]">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-rust hover:text-rust underline decoration-1 underline-offset-4 transition-colors"
          >
            {resource.title}
          </a>
        </h3>
        <div className="mt-1.5 min-w-0 lg:mt-[3px]">
          <p className="text-muted-foreground text-[1rem] leading-[1.55] text-pretty">
            {resource.description}
          </p>
          <div className="text-muted-foreground mt-1 flex flex-wrap gap-x-5 text-[0.9375rem]">
            <Topics topics={resource.topics} onChoose={onTopic} />
          </div>
        </div>
        <div className="text-muted-foreground flex min-w-0 items-center justify-between gap-4 text-[0.9375rem] lg:-mt-1.5 lg:flex-col lg:items-end lg:justify-start lg:gap-0">
          <CopyLink resource={resource} copy={copy} isCopied={isCopied} />
          <span className="min-w-0 truncate lg:order-first lg:flex lg:min-h-8 lg:items-center">
            {host(resource.url)}
          </span>
        </div>
      </div>
    </li>
  );
}

/** One link in full colour, with the thing from the shelf it was in. */
function Feature({
  resource,
  ground,
  copy,
  isCopied,
}: {
  resource: Resource;
  ground: "orange" | "amber";
  copy: (text: string, button: HTMLElement) => void;
  isCopied: boolean;
}) {
  // A car next to a link about trams would only confuse.
  const Drawing =
    resource.category === "travel" ? undefined : DRAWINGS[resource.category];
  return (
    <div
      className={cn(
        "text-foreground",
        ground === "orange"
          ? "bg-stripe-orange [--ground:var(--stripe-orange)]"
          : "bg-stripe-amber [--draw-amber:var(--card)] [--ground:var(--stripe-amber)]",
      )}
    >
      <div className="px-gutter max-w-shell mx-auto flex flex-col-reverse justify-between gap-x-10 gap-y-6 pt-8 pb-5 md:flex-row md:items-end lg:pt-10 lg:pb-7">
        <div className="max-w-[720px] min-w-0">
          <h3 className="font-serif text-[1.75rem] leading-[1.1] font-extrabold tracking-tight text-balance [overflow-wrap:anywhere] lg:text-[2.375rem]">
            {resource.title}
          </h3>
          <p className="mt-2.5 max-w-[620px] text-[1.0625rem] leading-[1.6] text-pretty">
            {resource.description}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-7">
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 text-[1rem] font-medium underline decoration-1 underline-offset-4 hover:decoration-[3px]"
            >
              {content.openLink}
            </a>
            <CopyLink resource={resource} copy={copy} isCopied={isCopied} />
          </div>
        </div>
        {Drawing && (
          <Drawing className="h-[84px] w-auto shrink-0 self-start md:mb-3 md:h-[150px] md:max-w-[30%] md:self-end" />
        )}
      </div>
    </div>
  );
}

function SearchBar({
  query,
  setQuery,
  onRandom,
  hasRolled,
  inputRef,
}: {
  query: string;
  setQuery: (query: string) => void;
  onRandom: () => void;
  hasRolled: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="bg-foreground text-card [&_:focus-visible]:outline-stripe-amber! sticky top-0 z-20">
      <search className="px-gutter max-w-shell mx-auto flex h-16 items-stretch gap-4 lg:h-20">
        <div className="relative flex min-w-0 grow items-center">
          <input
            ref={inputRef}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            aria-label={content.search}
            placeholder={content.search}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            className="placeholder:text-card/80 h-full w-full min-w-0 bg-transparent text-[1rem] font-medium text-ellipsis outline-none not-placeholder-shown:pr-11 md:text-[1.125rem] lg:text-[1.375rem] [&::-webkit-search-cancel-button]:hidden"
          />
          {query !== "" && (
            <button
              type="button"
              aria-label={content.clearSearch}
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-0 flex size-11 cursor-pointer items-center justify-center"
            >
              <CloseIcon />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={onRandom}
          className="text-stripe-amber hover:text-card shrink-0 cursor-pointer text-[0.9375rem] font-semibold whitespace-nowrap lg:text-[1.0625rem]"
        >
          {hasRolled ? content.random.again : content.random.idle}
        </button>
      </search>
    </div>
  );
}

/**
 * Thought about: an A to Z index like the back of a book (712 titles say
 * little without their line of text), pictures of the five picks as a way in
 * (lovely, but no help finding anything), and this: a shelf. The biggest
 * categories are things standing on it, the search is the brown stripe and
 * stays on screen, and the links are drawers below, a gap apart like the line.
 */
export default function ResourcesPage() {
  const list = useResources();
  const { copied, copy } = useCopy();
  const [random, setRandom] = useState<Resource>();
  const input = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);

  /** Brings the first result up under the search bar. */
  const toTop = () => {
    const y = top.current?.getBoundingClientRect().top ?? 0;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({
      top: y,
      behavior: still || y < 0 ? "instant" : "smooth",
    });
  };
  const choose = (id: string) => {
    list.setCategory(id === list.category ? "all" : id);
    setRandom(undefined);
  };
  const search = (query: string) => {
    list.setQuery(query);
    setRandom(undefined);
    // Typing at the top of the page shouldn't move it under the reader.
    if ((top.current?.getBoundingClientRect().top ?? 0) < 0) toTop();
  };
  const choice = (id: string): Choice => ({
    id,
    count: list.counts[id] ?? 0,
    isActive: list.category === id,
    onChoose: choose,
  });
  const visible = list.results.slice(0, list.shown);

  return (
    <Page>
      <div className="relative">
        <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
        <Navbar />
        <div
          className={cn(
            titleTop,
            "px-gutter relative pb-10 lg:grid lg:grid-cols-[1fr_minmax(0,620px)] lg:gap-16 lg:pb-16",
          )}
        >
          <h1 className={h1}>{content.title}</h1>
          <p className={cn(prose, "mt-6 max-w-[560px] lg:mt-0 lg:pt-16")}>
            {content.intro}
          </p>
        </div>
      </div>

      <div className="mx-[calc(50%-50vw)]">
        <div className="isolate max-md:px-5">
          <div className="md:px-gutter max-w-shell mx-auto grid grid-cols-6 gap-y-6 md:grid-cols-5 md:gap-x-4 lg:gap-x-8">
            {SHELF.map((item) => (
              <div
                key={item.id}
                className={cn(
                  "relative flex flex-col justify-end md:col-span-1",
                  item.place,
                )}
              >
                {/* The shelf runs the whole width; each thing brings a piece. */}
                <span
                  aria-hidden
                  className="bg-card absolute bottom-0 left-1/2 -z-10 h-11 w-screen -translate-x-1/2 lg:h-14"
                />
                <ShelfItem item={item} {...choice(item.id)} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card">
          <ul className="px-gutter max-w-shell mx-auto flex flex-wrap gap-x-2 pt-2 pb-3 max-xl:-translate-x-2 lg:pb-5 xl:justify-between">
            {["all", ...OTHERS].map((id) => (
              <ListItem key={id} {...choice(id)} />
            ))}
          </ul>
        </div>

        {/* A screen tall, so the search can reach the top with one result.
            Without scroll anchoring, which jumps up when the picks go. */}
        <div ref={top} className="min-h-svh [overflow-anchor:none]">
          <SearchBar
            query={list.query}
            setQuery={search}
            inputRef={input}
            hasRolled={random !== undefined}
            onRandom={() => {
              const pool = ALL_RESOURCES.filter((r) => r !== random);
              setRandom(pool[Math.floor(Math.random() * pool.length)]);
              toTop();
            }}
          />
          <div aria-live="polite">
            {random && (
              <Feature
                ground="orange"
                resource={random}
                copy={copy}
                isCopied={copied === random.url}
              />
            )}
          </div>

          {list.isStart && !random && (
            <section className="px-gutter max-w-shell mx-auto grid gap-x-10 pt-12 pb-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,11fr)] lg:pt-16 lg:pb-16">
              <h2 className={cn(h2, "mb-6")}>{content.picksTitle}</h2>
              <ul className="gap-x-10 gap-y-6 max-lg:space-y-5 lg:grid lg:grid-cols-2">
                {content.picks.map((pick) => (
                  <li key={pick.href}>
                    <SmartLink
                      link={pick}
                      className="decoration-rust hover:text-rust inline-block font-serif text-[1.4375rem] leading-[1.25] font-bold underline decoration-1 underline-offset-4 transition-colors max-lg:py-1.5"
                    />
                    <p className="text-muted-foreground mt-1 max-w-[460px] text-[1rem] leading-[1.6] text-pretty">
                      {pick.line}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visible.length === 0 ? (
            <div className="bg-card">
              <div className="px-gutter max-w-shell mx-auto py-16 lg:py-24">
                <h2 className={h2}>{content.empty.title}</h2>
                <p className={cn(prose, "mt-3")}>{content.empty.text}</p>
              </div>
            </div>
          ) : (
            <ul className="grid gap-[3px] md:gap-[6px]">
              {visible.map((resource, i) =>
                // Every eighth while browsing, to break up the rows.
                list.isStart && i % 8 === 4 ? (
                  <li key={resource.id}>
                    <Feature
                      ground="amber"
                      resource={resource}
                      copy={copy}
                      isCopied={copied === resource.url}
                    />
                  </li>
                ) : (
                  <Row
                    key={resource.id}
                    resource={resource}
                    onTopic={(topic) => search(topic.replaceAll("-", " "))}
                    copy={copy}
                    isCopied={copied === resource.url}
                  />
                ),
              )}
            </ul>
          )}
          <span role="status" className="sr-only">
            {list.query !== "" && `${list.results.length} ${content.title}`}
          </span>
          {list.shown < list.results.length && (
            <div className="px-gutter max-w-shell mx-auto pt-8">
              <button
                type="button"
                onClick={list.showMore}
                className={cn(button, "cursor-pointer")}
              >
                {content.loadMore}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="pt-16">
        <Footer from="right" />
      </div>
    </Page>
  );
}
