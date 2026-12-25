"use client";

import { useSyncExternalStore } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import { resources, type Pick } from "@/content/resources";
import { dayNumber, itemsOfDay } from "@/lib/daily";
import { ALL_RESOURCES } from "@/lib/resources";
import { h2 } from "./text-styles";

/** Midnight can pass while the page is open. */
function everyMinute(check: () => void) {
  const timer = setInterval(check, 60_000);
  return () => clearInterval(timer);
}

function pickOf(url: string): Pick[] {
  const written = resources.picks.find((pick) => pick.href === url);
  if (written) return [written];
  const link = ALL_RESOURCES.find((r) => r.url === url);
  return link ? [{ label: link.title, href: url, line: link.description }] : [];
}

/**
 * The page may have been built days ago, so the server leaves room for five
 * links and only the browser fills it in.
 */
export function TodaysPicks() {
  const day = useSyncExternalStore(
    everyMinute,
    () => dayNumber(),
    () => null,
  );
  const picks =
    day === null ? [] : itemsOfDay(day, resources.today.pool).flatMap(pickOf);
  return (
    <section className="px-gutter pt-14 lg:px-10">
      <h2 className={`${h2} mb-5`}>{resources.today.title}</h2>
      <ul className="max-w-[760px] max-lg:min-h-[54rem] sm:max-lg:min-h-[42rem] lg:min-h-[38rem]">
        {picks.map((pick) => (
          <li key={pick.href} className="fade-in py-3">
            <SmartLink
              link={pick}
              className="decoration-foreground/40 -my-2 inline-block py-2 font-serif text-[min(1.5rem,9vw)] leading-[1.2] font-extrabold tracking-tight text-balance underline decoration-1 underline-offset-4 hover:decoration-current lg:text-[1.75rem]"
            />
            <p className="text-muted-foreground mt-1 text-[1rem] leading-[1.6] text-pretty lg:text-[1.0625rem]">
              {pick.line}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
