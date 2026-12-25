"use client";

import { ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import { resources } from "@/content/resources";

export type Resource = {
  id?: string;
  title: string;
  description: string;
  url: string;
  category?: string;
  topics?: string[];
  featured?: boolean;
};

interface ResourceCardProps {
  resource: Resource;
  className?: string;
  onTopicClick?: (topic: string) => void;
}

export function ResourceCard({
  resource,
  className = "",
  onTopicClick,
}: ResourceCardProps) {
  const [copied, setCopied] = useState(false);

  const getDisplayUrl = (url: string) => {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  return (
    <div
      className={`bg-card border-border hover:border-primary rounded-2xl border-[1.5px] wrap-anywhere transition-colors ${className}`}
    >
      <div className="flex h-full flex-col p-7">
        {/* Title */}
        <h3 className="mb-[6px] font-serif text-[1.0625rem] font-bold">
          {resource.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-[0.8125rem] leading-[1.6]">
          {resource.description}
        </p>

        {/* Category + topics */}
        {(resource.category != null && resource.category !== "") ||
        (resource.topics?.length ?? 0) > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-[6px]">
            {resource.category && (
              <span className="text-rust bg-primary/8 inline-block rounded px-2 py-[3px] text-[0.6875rem] font-semibold tracking-[1.5px] uppercase">
                {resource.category}
              </span>
            )}
            {(resource.topics ?? []).slice(0, 4).map((t) =>
              onTopicClick ? (
                <button
                  key={t}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTopicClick(t);
                  }}
                  className="text-muted-foreground bg-foreground/6 hover:bg-primary/15 hover:text-rust cursor-pointer rounded-full px-[7px] py-[2px] font-mono text-[0.625rem] transition-colors"
                >
                  {t}
                </button>
              ) : (
                <span
                  key={t}
                  className="text-muted-foreground bg-foreground/6 rounded-full px-[7px] py-[2px] font-mono text-[0.625rem]"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        ) : null}

        {/* Spacer */}
        <div className="flex-1" />

        {/* URL bar */}
        <div className="border-border mt-4 flex items-center justify-between gap-2 border-t pt-3">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-rust truncate text-[0.75rem] transition-colors"
          >
            {getDisplayUrl(resource.url)}
          </a>
          <div className="-my-[11px] -mr-[11px] flex shrink-0">
            <button
              onClick={() => copyToClipboard(resource.url)}
              className="text-muted-foreground hover:text-rust flex size-11 cursor-pointer items-center justify-center transition-colors"
              aria-label={`${resources.copyLink}: ${resource.title}`}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-rust flex size-11 items-center justify-center transition-colors"
              aria-label={`${resources.openLink}: ${resource.title}`}
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
