"use client";

import { useId } from "react";
import { contact, type ContactMethod } from "@/content/site";
import { cn } from "@/lib/utils";
import { Door } from "./drawings";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { Popup, PopupClose } from "./popup";
import { useCopy } from "./use-copy";

function Method({
  method,
  copied,
  onCopy,
}: {
  method: ContactMethod;
  copied: boolean;
  onCopy: () => void;
}) {
  const { label, value, href } = method;
  return (
    <li className="flex items-stretch justify-between gap-2">
      <a
        href={href}
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        className="group short:py-1.5 min-w-0 grow py-2.5"
      >
        <span className="block text-[0.875rem]">{label}</span>
        <span className="block text-[min(1.0625rem,4.6vw)] font-semibold [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
          {value}
        </span>
      </a>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`${copied ? contact.copied : contact.copy} ${label}`}
        className="-mr-2 min-h-11 min-w-[68px] shrink-0 cursor-pointer px-2 text-right text-[0.9375rem] underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {copied ? contact.copied : contact.copy}
      </button>
    </li>
  );
}

/**
 * A small plain card. The door is for "if you're coming to Buenos Aires": it
 * stands on the line above the addresses, and opens once the card is there.
 */
export function Contact({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const title = useId();
  const { copied, copy } = useCopy();
  const copiedLabel = contact.methods.find((m) => m.value === copied)?.label;

  return (
    <Popup
      open={open}
      onClose={onClose}
      labelledBy={title}
      motion="card"
      className={cn(
        FIELDS.amber,
        "short:pt-3 short:pb-2 m-auto w-[min(100%-32px,460px)] px-7 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id={title}
          data-grows
          className="font-serif text-[1.75rem] leading-[1.1] font-extrabold tracking-tight"
        >
          {contact.title}
        </h2>
        <PopupClose label={labels.close} onClose={onClose} />
      </div>
      <div className="mt-3 flex items-end justify-between gap-5 sm:gap-8">
        <p className="short:pb-3 self-start pb-5 text-[1rem] leading-[1.55] text-pretty">
          {contact.intro}
        </p>
        <Door className="short:[--door:52px] shrink-0 [--door:84px] max-[359px]:[--door:60px]" />
      </div>
      <ul className="border-t-[3px] border-current pt-2">
        {contact.methods.map((method) => (
          <Method
            key={method.label}
            method={method}
            copied={copied === method.value}
            onCopy={() => copy(method.value)}
          />
        ))}
      </ul>
      <p role="status" className="sr-only">
        {copiedLabel && `${contact.copied} ${copiedLabel}`}
      </p>
    </Popup>
  );
}
