"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { contact } from "@/content/site";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedItem(label);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={contact.title}
      description={contact.intro}
      stripe
    >
      <div>
        {contact.methods.map((item, i) => (
          <div
            key={item.label}
            className={`flex items-center justify-between py-4 ${
              i < contact.methods.length - 1 ? "border-border border-b" : ""
            }`}
          >
            <a
              href={item.href}
              {...(item.href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="group min-w-0 flex-1 py-0.5"
            >
              <span className="text-foreground block font-serif text-base font-bold">
                {item.label}
              </span>
              <span className="text-muted-foreground group-hover:text-rust block truncate text-[0.8125rem] transition-colors">
                {item.value}
              </span>
            </a>
            <button
              onClick={() => handleCopy(item.value, item.label)}
              className="text-rust hover:text-foreground -my-0.5 -mr-2 min-h-11 cursor-pointer p-2 text-[0.8125rem] transition-colors"
              aria-label={`${contact.copy} ${item.label}`}
            >
              {copiedItem === item.label ? contact.copied : contact.copy}
            </button>
          </div>
        ))}
      </div>
    </Modal>
  );
}
