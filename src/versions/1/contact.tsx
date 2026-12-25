"use client";

import { useId } from "react";
import { contact, type ContactMethod } from "@/content/site";
import { cn } from "@/lib/utils";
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
    <li className="flex items-center justify-between gap-4 border-t border-current/30">
      <a
        href={href}
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        className="group short:py-1.5 min-w-0 grow py-3"
      >
        <span className="block text-[0.9375rem]">{label}</span>
        <span className="block text-[min(1.125rem,5vw)] font-medium [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
          {value}
        </span>
      </a>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`${copied ? contact.copied : contact.copy} ${label}`}
        className="min-h-11 min-w-11 shrink-0 cursor-pointer text-right text-[0.9375rem] font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {copied ? contact.copied : contact.copy}
      </button>
    </li>
  );
}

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
      className={cn(
        FIELDS.burnt,
        "short:pt-4 short:pb-4 m-auto w-[min(100%-32px,440px)] rounded-bl-[63px] px-7 pt-6 pb-7",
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
      <p className="short:mt-1 short:mb-2 mt-2 mb-5 text-[1rem] leading-[1.55] text-pretty">
        {contact.intro}
      </p>
      <ul>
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
