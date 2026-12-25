"use client";

import { useId } from "react";
import { h2 } from "@/components/ui/text-styles";
import { contact, type ContactMethod } from "@/content/site";
import { cn } from "@/lib/utils";
import { FIELDS } from "./fields";
import { labels } from "./labels";
import { Sheet, SheetClose } from "./sheet";
import { useCopy } from "./use-copy";

function Method({
  method,
  big,
  copied,
  onCopy,
}: {
  method: ContactMethod;
  big: boolean;
  copied: boolean;
  onCopy: () => void;
}) {
  const { label, value, href } = method;
  return (
    <li>
      <a
        href={href}
        {...(href.startsWith("http") && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
        aria-label={`${label}: ${value}`}
        className={cn(
          "block font-serif tracking-tight decoration-2 underline-offset-[0.14em] hover:underline",
          big
            ? "text-[min(calc((100vw-104px)/7.7),68px)] leading-[1.15] font-black"
            : "py-2 text-[min(calc((100vw-104px)/11),32px)] leading-[1.2] font-bold",
        )}
      >
        {value}
      </a>
      <div className="flex items-center gap-5 text-[16px]">
        <span>{label}</span>
        <button
          type="button"
          onClick={onCopy}
          aria-label={`${copied ? contact.copied : contact.copy} ${label}`}
          className="min-h-11 cursor-pointer px-1 font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {copied ? contact.copied : contact.copy}
        </button>
      </div>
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
    <Sheet
      open={open}
      onClose={onClose}
      labelledBy={title}
      className="sm:min-h-[min(100dvh-16px,900px)] sm:w-[min(100%,800px)]"
    >
      <div
        className={cn(
          FIELDS.burnt,
          "flex grow flex-col px-5 pt-[26px] pb-8 sm:px-12 sm:pt-[26px] sm:pb-12",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id={title}
            className={cn(h2, "max-md:text-[min(32px,8.5vw)] sm:pt-3")}
          >
            {contact.title}
          </h2>
          <SheetClose label={labels.close} onClose={onClose} />
        </div>
        <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-pretty">
          {contact.intro}
        </p>
        <ul className="mt-9 space-y-5 sm:mt-auto sm:pt-10">
          {contact.methods.map((method, i) => (
            <Method
              key={method.label}
              method={method}
              big={i < 2}
              copied={copied === method.value}
              onCopy={() => copy(method.value)}
            />
          ))}
        </ul>
        <p role="status" className="sr-only">
          {copiedLabel && `${contact.copied} ${copiedLabel}`}
        </p>
      </div>
    </Sheet>
  );
}
