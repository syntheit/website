"use client";

import { X } from "lucide-react";
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type Ref,
} from "react";
import { resources } from "@/content/resources";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { Die } from "./resources-die";
import {
  ALL,
  CATEGORIES,
  UrlListener,
  categoryOf,
  topicName,
  useLinks,
  type Category,
  type Link,
} from "./resources-links";
import { Roll } from "./resources-roll";
import { TodaysPicks } from "./resources-today";
import { PhoneWall, Wall } from "./resources-wall";
import { h2 } from "./text-styles";
import { useCopy } from "./use-copy";
import "./resources.css";

/** Wikipedia's domain says nothing the category doesn't. */
function site({ url, category }: Link) {
  if (category === "wikipedia" || category === "youtube") return null;
  return new URL(url).hostname.replace(/^www\./, "");
}

function CopyLink({
  link,
  copied,
  onCopy,
  className,
}: {
  link: Link;
  copied: boolean;
  onCopy: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`${copied ? contact.copied : resources.copyLink}: ${link.title}`}
      className={cn(
        "min-h-11 min-w-12 cursor-pointer text-[0.9375rem] font-medium underline-offset-4 hover:underline",
        className,
      )}
    >
      {copied ? contact.copied : contact.copy}
    </button>
  );
}

/** How many letters fit on one line of a phone, counting a gap as two. */
const FITS = { small: 28, phone: 36 };

/**
 * The category and the topics, as plain text on one line. Phones leave out the
 * ones that wouldn't fit.
 */
function Topics({
  link,
  onCategory,
  onTopic,
  className,
}: {
  link: Link;
  onCategory?: () => void;
  onTopic: (topic: string) => void;
  className?: string;
}) {
  const name = onCategory ? categoryOf(link.category).name : "";
  const lettersUpTo = (i: number) =>
    link.topics
      .slice(0, i + 1)
      .reduce((sum, t) => sum + t.length + 2, name.length);
  const word =
    "min-h-11 min-w-11 cursor-pointer text-left underline-offset-4 outline-offset-[-2px]! hover:underline";
  return (
    <div className={cn("flex gap-x-4 text-[0.9375rem]", className)}>
      {onCategory && (
        <button
          type="button"
          onClick={onCategory}
          className={cn(word, "shrink-0 font-medium")}
        >
          {name}
        </button>
      )}
      {link.topics.slice(0, 3).map((topic, i) => (
        <button
          key={topic}
          type="button"
          onClick={() => onTopic(topic)}
          className={cn(
            word,
            "truncate",
            i > 0 && lettersUpTo(i) > FITS.phone && "max-lg:hidden",
            i > 0 && lettersUpTo(i) > FITS.small && "max-[23rem]:hidden",
          )}
        >
          {topicName(topic)}
        </button>
      ))}
    </div>
  );
}

function Title({ link, className }: { link: Link; className: string }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-serif text-balance [overflow-wrap:anywhere] underline decoration-current/40 decoration-1 underline-offset-4 hover:decoration-current",
        className,
      )}
    >
      {link.title}
    </a>
  );
}

/**
 * What's in the list, on the colour of its category, and how to get out. On
 * phones it's one line that stays under the search.
 */
function Face({
  category,
  query,
  count,
  headingRef,
  onClearQuery,
  onReset,
  className,
  ...props
}: {
  category: Category;
  query: string;
  count: number;
  headingRef?: Ref<HTMLHeadingElement>;
  onClearQuery?: () => void;
  onReset?: () => void;
} & ComponentProps<"div">) {
  const isAll = category === ALL;
  return (
    <div
      className={cn(
        FIELDS[category.color],
        "px-gutter flex min-h-12 items-center justify-between gap-x-3 [grid-area:1/1] lg:block lg:px-10 lg:pt-14 lg:pb-4",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-baseline gap-x-2.5 lg:gap-x-4">
        <h2
          ref={headingRef}
          tabIndex={-1}
          data-focus-start
          className={cn(
            "min-w-0 font-serif text-[1.375rem] leading-[1.2] font-black tracking-tight max-lg:truncate max-[23rem]:text-[1.25rem]",
            isAll
              ? "[overflow-wrap:anywhere] lg:text-[3.25rem]"
              : "shrink-0 lg:text-[5rem] lg:leading-none",
          )}
        >
          {isAll ? quoted(query) : category.name}
        </h2>
        <p
          role="status"
          className={cn(
            "flex gap-x-1.5 lg:text-[1.1875rem]",
            isAll ? "shrink-0" : "min-w-0",
          )}
        >
          <span className="shrink-0">{count}</span>
          {!isAll && query && (
            <span className="max-lg:truncate">{quoted(query)}</span>
          )}
        </p>
      </div>
      <div className="flex shrink-0 gap-x-7 lg:mt-4">
        {query && (
          // Phones have the one in the search, just above.
          <ClearButton
            onClick={onClearQuery}
            className={isAll ? undefined : "max-lg:hidden"}
          >
            {resources.clearSearch}
          </ClearButton>
        )}
        {!isAll && (
          <ClearButton onClick={onReset}>
            {resources.showAll} {ALL.count}
          </ClearButton>
        )}
      </div>
    </div>
  );
}

function ClearButton({
  className,
  children,
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "flex min-h-11 cursor-pointer items-center gap-1.5 font-medium underline decoration-1 underline-offset-4 hover:decoration-2",
        className,
      )}
      {...props}
    >
      <X aria-hidden className="size-4" />
      <span>{children}</span>
    </button>
  );
}

const quoted = (query: string) => `“${query}”`;

export function ResourcesIndex() {
  const {
    category,
    before,
    query,
    text,
    pick,
    count,
    links,
    more,
    readUrl,
    setQuery,
    choose,
    searchTopic,
    reset,
    showMore,
    pickRandom,
    clearPick,
  } = useLinks();
  const { copied, copy } = useCopy();
  const top = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const dieButton = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const isStart = category === ALL && query === "";

  /** Down the wall or up it. */
  const direction = before
    ? Math.sign(CATEGORIES.indexOf(category) - CATEGORIES.indexOf(before))
    : 0;

  /** If the list was scrolled past its start, goes back there. */
  const toTop = () => {
    if ((top.current?.getBoundingClientRect().top ?? 0) < 0) {
      top.current?.scrollIntoView();
    }
  };
  const onWall = (id: string) => {
    if (id === ALL.id) reset();
    else choose(id === category.id ? ALL.id : id);
    toTop();
  };

  // What was clicked in the list is gone, so reading goes on at the title.
  const focusHeading = useRef(false);
  useEffect(() => {
    if (!focusHeading.current) return;
    focusHeading.current = false;
    heading.current?.focus({ preventScroll: true });
  });
  const fromList = (change: () => void) => {
    focusHeading.current = true;
    change();
    toTop();
  };
  const onTopic = (topic: string) => fromList(() => searchTopic(topic));

  return (
    <div
      ref={top}
      // Keep a random pick in view instead of the wall it pushes down.
      className="[overflow-anchor:none] lg:grid lg:grid-cols-[calc(var(--gutter)+250px)_minmax(0,1fr)] lg:gap-x-(--seam) xl:grid-cols-[calc(var(--gutter)+300px)_minmax(0,1fr)]"
    >
      <Suspense fallback={null}>
        <UrlListener onChange={readUrl} />
      </Suspense>
      <div className="max-lg:hidden">
        <Wall chosen={category} onChoose={onWall} />
      </div>

      <div className="min-h-svh min-w-0">
        <div
          data-field
          role="search"
          className="sticky top-0 z-20 mr-[calc(var(--bleed)*-1)] flex h-14 lg:h-16"
        >
          <div className="bg-card relative min-w-0 grow">
            <input
              ref={input}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              aria-label={resources.search}
              placeholder={resources.search}
              value={text}
              onChange={(e) => {
                setQuery(e.target.value);
                toTop();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
                if (e.key === "Escape") setQuery("");
              }}
              className="placeholder:text-muted-foreground pl-gutter size-full pr-12 text-[1.0625rem] outline-offset-[-5px]! placeholder-shown:pr-1 lg:pl-10 lg:text-[1.1875rem]"
            />
            {text && (
              <button
                type="button"
                aria-label={resources.clearSearch}
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
                className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center"
              >
                <X aria-hidden className="size-5" />
              </button>
            )}
          </div>
          <button
            ref={dieButton}
            type="button"
            onClick={() => {
              pickRandom();
              toTop();
            }}
            className={cn(
              FIELDS.orange,
              "die-button hover:bg-stripe-amber lg:pr-gutter flex shrink-0 cursor-pointer items-center gap-2.5 px-4 text-[1rem] font-medium outline-offset-[-5px]! transition-colors sm:px-5 lg:px-8",
            )}
          >
            <Die face={5} className="size-7 shrink-0 lg:size-8" />
            <span className="max-[23rem]:sr-only">{resources.random.idle}</span>
          </button>
        </div>

        <Roll
          pick={pick}
          onAgain={pickRandom}
          onClose={() => {
            clearPick();
            dieButton.current?.focus();
          }}
        >
          {(link) => (
            <>
              <Title
                link={link}
                className="block text-[min(1.75rem,7.5vw)] leading-[1.1] font-black tracking-tight decoration-2 lg:pr-8 lg:text-[2.75rem]"
              />
              <p className="max-w-[620px] text-[1rem] leading-[1.55] text-pretty max-sm:col-span-full sm:mt-3 lg:text-[1.0625rem]">
                {link.description}
              </p>
            </>
          )}
        </Roll>

        <PhoneWall chosen={category} onChoose={onWall} />

        {!isStart && (
          <div
            data-field
            className="face-bar mr-[calc(var(--bleed)*-1)] grid grid-cols-[minmax(0,1fr)] max-lg:mt-(--seam)"
          >
            {/* The new one slides over it. */}
            {before && before !== ALL && (
              <Face
                category={before}
                query=""
                count={before.count}
                aria-hidden
                inert
              />
            )}
            <Face
              key={category.id}
              category={category}
              query={query}
              count={count}
              headingRef={heading}
              onClearQuery={() => fromList(() => setQuery(""))}
              onReset={() => fromList(reset)}
              className={cn(direction !== 0 && "wipe-in")}
            />
          </div>
        )}

        <div
          key={isStart ? "start" : `in ${category.id}`}
          style={{ "--shift": `${direction * 24}px` } as CSSProperties}
          className={cn(direction !== 0 && "slide-in")}
        >
          {isStart && (
            <>
              <TodaysPicks />
              <div className="px-gutter flex flex-wrap items-baseline gap-x-4 pt-14 lg:px-10">
                <h2 ref={heading} tabIndex={-1} data-focus-start className={h2}>
                  {ALL.name}
                </h2>
                <span className="text-[1.1875rem]">{ALL.count}</span>
              </div>
            </>
          )}

          {links.length > 0 ? (
            <ul className="px-gutter pt-6 lg:px-10">
              {links.map((link) => (
                <li
                  key={link.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 pt-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] xl:gap-x-10"
                >
                  <div>
                    <Title
                      link={link}
                      className="inline-block text-[min(1.25rem,8vw)] leading-[1.25] font-bold max-lg:py-2.5 pointer-coarse:py-2.5"
                    />
                    {site(link) && (
                      <p className="text-muted-foreground text-[0.9375rem] break-words max-lg:-mt-2 max-lg:mb-1">
                        {site(link)}
                      </p>
                    )}
                  </div>
                  <CopyLink
                    link={link}
                    copied={copied === link.url}
                    onCopy={() => copy(link.url)}
                    className="self-start text-right lg:-mt-2.5 xl:order-last"
                  />
                  <div className="max-xl:col-span-full">
                    <p className="text-muted-foreground text-[1rem] leading-[1.5] text-pretty">
                      {link.description}
                    </p>
                    <Topics
                      link={link}
                      onCategory={
                        category === ALL
                          ? () => fromList(() => choose(link.category))
                          : undefined
                      }
                      onTopic={onTopic}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-gutter pt-8 lg:px-10">
              <h3 className="font-serif text-[1.4375rem] font-bold">
                {resources.empty.title}
              </h3>
              <p className="text-muted-foreground mt-1.5 text-[1.0625rem]">
                {resources.empty.text}
              </p>
            </div>
          )}
          {more && (
            <div data-field className="mr-[calc(var(--bleed)*-1)] pt-8">
              <button
                type="button"
                onClick={showMore}
                className={cn(
                  FIELDS.cream,
                  "px-gutter hover:bg-stripe-amber h-14 w-full cursor-pointer text-left text-[1.0625rem] font-medium outline-offset-[-5px]! transition-colors lg:h-16 lg:px-10 lg:text-[1.1875rem]",
                )}
              >
                {resources.loadMore}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
