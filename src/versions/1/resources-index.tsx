"use client";

import { X } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import { h2 } from "@/components/ui/text-styles";
import { resources } from "@/content/resources";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { useCopy } from "./use-copy";
import {
  ALL,
  CATEGORIES,
  categoryOf,
  topicName,
  useLinks,
  type Category,
  type Link,
} from "./use-links";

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
        "min-h-11 min-w-12 cursor-pointer text-[15px] font-medium underline-offset-4 hover:underline",
        className,
      )}
    >
      {copied ? contact.copied : contact.copy}
    </button>
  );
}

/** The category and the topics, as plain text. One line, whatever fits. */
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
  const word =
    "min-h-11 cursor-pointer text-left underline-offset-4 outline-offset-[-2px]! hover:underline";
  return (
    <div
      className={cn(
        "flex h-[max(44px,1lh)] flex-wrap gap-x-4 overflow-hidden text-[15px]",
        className,
      )}
    >
      {onCategory && (
        <button
          type="button"
          onClick={onCategory}
          className={cn(word, "font-medium")}
        >
          {categoryOf(link.category)?.name}
        </button>
      )}
      {link.topics.slice(0, 3).map((topic) => (
        <button
          key={topic}
          type="button"
          onClick={() => onTopic(topic)}
          className={word}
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
        FIELDS[color],
        "slab pl-gutter group flex w-full cursor-pointer items-baseline gap-2.5 text-left font-serif outline-offset-[-5px]!",
        count > 300
          ? "pt-4 text-[44px] leading-none font-black tracking-tight lg:max-xl:text-[36px]"
          : count > 100
            ? "pt-2.5 text-[28px] leading-none font-extrabold tracking-tight"
            : "text-[18px] leading-[44px] font-bold lg:leading-[max(32px,1lh)]",
      )}
    >
      <span
        className={cn(
          "decoration-2 underline-offset-4 group-hover:underline",
          chosen && "underline",
        )}
      >
        {name}
      </span>
      <span className="font-sans text-[15px] font-normal tracking-normal">
        {count}
      </span>
    </button>
  );
}

/**
 * Every category as a field whose height is how many links it holds: a pixel
 * each on desktop and half that on phones, with a floor so that the small ones
 * can be read and tapped.
 */
function Wall({
  chosen,
  onChoose,
  className,
}: {
  chosen: string;
  onChoose: (id: string) => void;
  className?: string;
}) {
  return (
    <div data-field className={cn("wall", className)}>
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
  const pickColor = pick && categoryOf(pick.category)?.color;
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
        <Wall
          chosen={category}
          onChoose={onChoose}
          className="sticky top-0 flex h-[min(100svh,960px)] rounded-br-(--bend)"
        />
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
              className="placeholder:text-muted-foreground pl-gutter size-full pr-12 text-[17px] outline-offset-[-5px]! lg:pl-10 lg:text-[19px]"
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
              "hover:bg-stripe-amber lg:pr-gutter max-w-[45%] shrink-0 cursor-pointer px-5 text-[16px] font-medium outline-offset-[-5px]! transition-colors lg:px-8",
            )}
          >
            {pick ? resources.random.again : resources.random.idle}
          </button>
        </div>

        <div aria-live="polite">
          {pick && pickColor && (
            <div
              data-field
              className={cn(
                FIELDS[pickColor],
                "px-gutter mr-[calc(var(--bleed)*-1)] pt-9 pb-6 max-lg:mb-(--seam) lg:px-10 lg:pt-12 lg:pb-9",
              )}
            >
              <Title
                link={pick}
                className="block text-[34px] leading-[1.1] font-black tracking-tight decoration-2 lg:text-[52px]"
              />
              <p className="mt-4 max-w-[620px] text-[17px] leading-[1.6] text-pretty">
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
            <Wall
              chosen={category}
              onChoose={onChoose}
              className="overflow-hidden rounded-br-(--bend) lg:hidden"
            />
            <section className="px-gutter pt-14 lg:px-10 lg:pt-14">
              <h2 className={cn(h2, "mb-5")}>{resources.picksTitle}</h2>
              <ul className="max-w-[760px]">
                {resources.picks.map((item) => (
                  <li key={item.href} className="py-3">
                    <SmartLink
                      link={item}
                      className="decoration-foreground/40 -my-2 inline-block py-2 font-serif text-[24px] leading-[1.2] font-extrabold tracking-tight underline decoration-1 underline-offset-4 hover:decoration-current lg:text-[28px]"
                    />
                    <p className="text-muted-foreground mt-1 text-[16px] leading-[1.6] text-pretty lg:text-[17px]">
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
                  FIELDS[current.color],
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
                ? "text-[min(52px,14vw)] leading-none font-black lg:text-[80px]"
                : h2,
            )}
          >
            {current?.name ?? ALL.name}
          </h2>
          <span role="status" className="text-[19px]">
            {count}
          </span>
          {current && (
            <button
              type="button"
              onClick={() => onChoose(ALL.id)}
              className={cn(
                TEXT_BUTTON,
                "mt-1.5 basis-full text-left text-[16px] font-medium",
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
                    className="inline-block text-[20px] leading-[1.25] font-bold max-lg:py-2.5"
                  />
                  {site(link) && (
                    <p className="text-muted-foreground text-[15px] break-words max-lg:-mt-2 max-lg:mb-1">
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
                  <p className="text-muted-foreground text-[16px] leading-[1.5] text-pretty">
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
            <h3 className="font-serif text-[23px] font-bold">
              {resources.empty.title}
            </h3>
            <p className="text-muted-foreground mt-1.5 text-[17px]">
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
                "px-gutter hover:bg-stripe-amber h-14 w-full cursor-pointer text-left text-[17px] font-medium outline-offset-[-5px]! transition-colors lg:h-16 lg:px-10 lg:text-[19px]",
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
