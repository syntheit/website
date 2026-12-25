"use client";

import { X } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { SmartLink } from "@/components/ui/smart-link";

import { resources } from "@/content/resources";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";
import { FIELDS, LG_FIELDS, PHONE_FIELDS } from "./fields";
import { useCopy } from "./use-copy";
import {
  ALL,
  CATEGORIES,
  PHONE_ROWS,
  categoryOf,
  topicName,
  useLinks,
  type Category,
  type Link,
} from "./use-links";
import { h2 } from "./text-styles";

const fieldOf = ({ color, phoneColor }: Category) =>
  cn(LG_FIELDS[color], PHONE_FIELDS[phoneColor]);

const TOTAL = CATEGORIES.reduce((sum, { count }) => sum + count, 0);
const TEXT_BUTTON =
  "min-h-11 cursor-pointer underline decoration-1 underline-offset-4 hover:decoration-2";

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
  const name = onCategory ? (categoryOf(link.category)?.name ?? "") : "";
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

function Slab({
  category,
  chosen,
  onClick,
}: {
  category: Category;
  chosen: boolean;
  onClick: () => void;
}) {
  const { name, count, color } = category;
  return (
    <button
      type="button"
      aria-pressed={chosen}
      data-title={count > 300 || undefined}
      onClick={onClick}
      style={{ "--count": count } as CSSProperties}
      className={cn(
        LG_FIELDS[color],
        "slab group flex max-w-full cursor-pointer items-baseline gap-x-2.5 gap-y-4 text-left font-serif outline-offset-[-5px]!",
        count > 300
          ? "flex-wrap pt-3.5 text-[min(2.75rem,11.5vw)] leading-none font-black tracking-tight lg:max-xl:text-[2.25rem]"
          : count > 100
            ? "pt-2.5 pb-2 text-[min(1.625rem,9vw)] leading-none font-extrabold tracking-tight lg:text-[1.75rem]"
            : "text-[1.125rem] leading-[2.75rem] font-bold lg:leading-[max(32px,1lh)]",
      )}
    >
      <span
        className={cn(
          "min-w-0 [overflow-wrap:break-word] decoration-2 underline-offset-4 group-hover:underline",
          count > 300 && "[overflow-wrap:anywhere]",
          chosen && "underline",
        )}
      >
        {name}
      </span>
      <span className="font-sans text-[0.9375rem] font-normal tracking-normal">
        {count}
      </span>
    </button>
  );
}

interface WallProps {
  chosen: string;
  onChoose: (id: string) => void;
}

/**
 * Every category as a field whose height is how many links it holds, about a
 * pixel each, with a floor so that the small ones can be read and clicked.
 */
function Wall({ chosen, onChoose }: WallProps) {
  return (
    <div
      data-field
      className="wall sticky top-0 flex h-[min(100svh,960px)] rounded-br-(--bend)"
    >
      {CATEGORIES.map((category) => (
        <Slab
          key={category.id}
          category={category}
          chosen={chosen === category.id}
          onClick={() => onChoose(category.id)}
        />
      ))}
    </div>
  );
}

/** The same in half a phone screen: one field a row, two categories in most. */
function PhoneWall({ chosen, onChoose }: WallProps) {
  return (
    <div data-field className="overflow-hidden rounded-br-(--bend) lg:hidden">
      {PHONE_ROWS.map((row) => (
        <div
          key={row[0]?.id}
          className={cn("flex flex-wrap", FIELDS[row[0]!.phoneColor])}
        >
          {row.map((category) => (
            <Slab
              key={category.id}
              category={category}
              chosen={chosen === category.id}
              onClick={() => onChoose(category.id)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function ResourcesIndex() {
  const {
    category,
    query,
    pick,
    count,
    links,
    more,
    setQuery,
    choose,
    searchTopic,
    showMore,
    pickRandom,
  } = useLinks();
  const { copied, copy } = useCopy();
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const current = categoryOf(category);
  const pickCategory = pick && categoryOf(pick.category);
  const browsing = !current && query.trim() === "";

  /** Whatever was asked for shows up at the top of the list. */
  const toTop = (focus = true) => {
    if ((top.current?.getBoundingClientRect().top ?? 0) !== 0) {
      top.current?.scrollIntoView();
    }
    if (focus) heading.current?.focus({ preventScroll: true });
  };
  const onChoose = (id: string) => {
    choose(id);
    toTop();
  };
  const onTopic = (topic: string) => {
    searchTopic(topic);
    toTop();
  };

  return (
    <div
      ref={top}
      // Keep a random pick in view instead of the wall it pushes down.
      className="[overflow-anchor:none] lg:grid lg:grid-cols-[calc(var(--gutter)+250px)_minmax(0,1fr)] lg:gap-x-(--seam) xl:grid-cols-[calc(var(--gutter)+300px)_minmax(0,1fr)]"
    >
      <div className="max-lg:hidden">
        <Wall chosen={category} onChoose={onChoose} />
      </div>

      <div className="min-w-0">
        <div
          data-field
          role="search"
          className="sticky top-0 z-20 mr-[calc(var(--bleed)*-1)] flex min-h-14 lg:min-h-16"
        >
          <div className="bg-card relative min-w-0 grow">
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              aria-label={resources.search}
              placeholder={resources.search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                toTop(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              className="placeholder:text-muted-foreground pl-gutter size-full pr-12 text-[1.0625rem] outline-offset-[-5px]! placeholder-shown:pr-1 lg:pl-10 lg:text-[1.1875rem]"
            />
            {query && (
              <button
                type="button"
                aria-label={resources.clearSearch}
                onClick={() => setQuery("")}
                className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center"
              >
                <X aria-hidden className="size-5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              pickRandom();
              toTop(false);
            }}
            className={cn(
              FIELDS.orange,
              "hover:bg-stripe-amber lg:pr-gutter max-w-[45%] shrink-0 cursor-pointer px-[16px] text-[1rem] font-medium outline-offset-[-5px]! transition-colors sm:px-5 lg:px-8",
            )}
          >
            {pick ? resources.random.again : resources.random.idle}
          </button>
        </div>

        <div aria-live="polite">
          {pick && pickCategory && (
            <div
              data-field
              className={cn(
                fieldOf(pickCategory),
                "px-gutter mr-[calc(var(--bleed)*-1)] pt-9 pb-6 max-lg:mb-(--seam) lg:px-10 lg:pt-12 lg:pb-9",
              )}
            >
              <Title
                link={pick}
                className="block text-[2.125rem] leading-[1.1] font-black tracking-tight decoration-2 lg:text-[3.25rem]"
              />
              <p className="mt-4 max-w-[620px] text-[1.0625rem] leading-[1.6] text-pretty">
                {pick.description}
              </p>
              <Topics
                link={pick}
                onCategory={() => onChoose(pick.category)}
                onTopic={onTopic}
                className="mt-4"
              />
              <CopyLink
                link={pick}
                copied={copied === pick.url}
                onCopy={() => copy(pick.url)}
                className="text-left"
              />
            </div>
          )}
        </div>

        {browsing && (
          <>
            <PhoneWall chosen={category} onChoose={onChoose} />
            <section className="px-gutter pt-14 lg:px-10 lg:pt-14">
              <h2 className={cn(h2, "mb-5")}>{resources.picksTitle}</h2>
              <ul className="max-w-[760px]">
                {resources.picks.map((item) => (
                  <li key={item.href} className="py-3">
                    <SmartLink
                      link={item}
                      className="decoration-foreground/40 -my-2 inline-block py-2 font-serif text-[min(1.5rem,9vw)] leading-[1.2] font-extrabold tracking-tight underline decoration-1 underline-offset-4 hover:decoration-current lg:text-[1.75rem]"
                    />
                    <p className="text-muted-foreground mt-1 text-[1rem] leading-[1.6] text-pretty lg:text-[1.0625rem]">
                      {item.line}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        <div
          data-field={current ? "" : undefined}
          className={cn(
            "px-gutter flex flex-wrap items-baseline gap-x-4 lg:px-10",
            current
              ? cn(
                  fieldOf(current),
                  "mr-[calc(var(--bleed)*-1)] pt-10 pb-5 lg:pt-16 lg:pb-7",
                )
              : "pt-14",
          )}
        >
          <h2
            ref={heading}
            tabIndex={-1}
            data-focus-start
            className={cn(
              "font-serif tracking-tight",
              current
                ? "text-[min(3.25rem,14vw)] leading-none font-black lg:text-[5rem]"
                : h2,
            )}
          >
            {current?.name ?? ALL.name}
          </h2>
          <span
            role="status"
            className="text-[1.1875rem] [overflow-wrap:anywhere]"
          >
            {count}
          </span>
          {current && (
            <button
              type="button"
              onClick={() => onChoose(ALL.id)}
              className={cn(
                TEXT_BUTTON,
                "mt-1.5 basis-full text-left text-[1rem] font-medium",
              )}
            >
              {ALL.name} ({TOTAL})
            </button>
          )}
        </div>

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
                      current ? undefined : () => onChoose(link.category)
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
  );
}
