"use client";

import { useId } from "react";
import { contact, type ContactMethod } from "@/content/site";
import { Door } from "./drawings";
import { CloseIcon, Panel } from "./panel";
import { useCopy } from "./use-copy";

function Method({
  method,
  isCopied,
  onCopy,
}: {
  method: ContactMethod;
  isCopied: boolean;
  onCopy: (button: HTMLElement) => void;
}) {
  return (
    <li className="flex items-stretch gap-2">
      <a
        href={method.href}
        {...(method.href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        className="group short:py-1.5 min-w-0 grow py-2.5"
      >
        <span className="block text-[0.875rem]">{method.label}</span>
        <span className="block text-[min(1.0625rem,4.6vw)] font-semibold [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
          {method.value}
        </span>
      </a>
      <button
        type="button"
        onClick={(event) => onCopy(event.currentTarget)}
        aria-label={`${contact.copy} ${method.label}`}
        className="-mr-2 min-h-11 min-w-[68px] shrink-0 cursor-pointer px-2 text-right text-[0.9375rem] underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {isCopied ? contact.copied : contact.copy}
      </button>
    </li>
  );
}

/**
 * Thought about: a sheet hanging from the top of the page, the whole screen
 * with addresses as big as titles (built it, too much), and this: a small
 * plain card. The door is for "if you're coming to Buenos Aires", and it has a
 * letter slot.
 */
export function Contact({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const { copied, copy } = useCopy();
  return (
    <Panel
      size="card"
      labelledBy={titleId}
      isOpen={isOpen}
      onClose={onClose}
      className="bg-stripe-amber text-foreground [--draw-amber:var(--card)] [--ground:var(--stripe-amber)]"
    >
      <div className="short:pt-4 short:pb-3 px-7 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6">
        <div className="flex items-center justify-between">
          <h2
            id={titleId}
            className="font-serif text-[1.75rem] leading-none font-extrabold tracking-tight"
          >
            {contact.title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="-mr-3 flex size-11 cursor-pointer items-center justify-center"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="mt-3 flex items-end justify-between gap-6 sm:mt-2">
          <p className="pb-3 text-[1rem] leading-[1.55] text-pretty">
            {contact.intro}
          </p>
          <Door className="h-[136px] w-auto shrink-0 max-[359px]:hidden sm:h-[118px]" />
        </div>
        <ul className="border-foreground border-t-[3px] pt-2">
          {contact.methods.map((method) => (
            <Method
              key={method.label}
              method={method}
              isCopied={copied === method.value}
              onCopy={(button) => copy(method.value, button)}
            />
          ))}
        </ul>
        <span role="status" className="sr-only">
          {copied && contact.copied}
        </span>
      </div>
    </Panel>
  );
}
