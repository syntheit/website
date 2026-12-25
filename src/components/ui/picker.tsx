"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface PickerOption {
  value: string;
  label: string;
  /** Optional count shown right-aligned next to the label. */
  count?: number;
}

interface BasePickerProps {
  options: PickerOption[];
  placeholder: string;
  /** If true, render a search input at the top of the popover. */
  searchable?: boolean;
  /** Width of the trigger button — defaults to fit-content. */
  className?: string;
  /** Width of the popover content — defaults to 240px. */
  contentWidth?: number;
  align?: "start" | "center" | "end";
}

interface SingleProps extends BasePickerProps {
  multi?: false;
  value: string | undefined;
  onChange: (next: string | undefined) => void;
  /** Label for the "deselect / all" option at the top of the list. */
  clearLabel?: string;
}

interface MultiProps extends BasePickerProps {
  multi: true;
  value: string[];
  onChange: (next: string[]) => void;
  /** When the multi-selection is empty, the trigger shows this label. */
  emptyLabel?: string;
}

export type PickerProps = SingleProps | MultiProps;

function isMulti(p: PickerProps): p is MultiProps {
  return p.multi === true;
}

/**
 * Popover-based single or multi-select with optional search. Consistent
 * styling with the warm-tan palette. Use single for filters that pick one
 * value, multi for cases like categories where a place can have many.
 */
export function Picker(props: PickerProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open && props.searchable) {
      const t = setTimeout(() => inputRef.current?.focus(), 0);
      return () => clearTimeout(t);
    }
    if (!open) setSearch("");
    return;
  }, [open, props.searchable]);

  const filtered = useMemo(() => {
    if (!search.trim()) return props.options;
    const q = search.toLowerCase();
    return props.options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
    );
  }, [props.options, search]);

  const triggerLabel = isMulti(props)
    ? renderMultiTrigger(props)
    : renderSingleTrigger(props);

  const toggle = (val: string) => {
    if (isMulti(props)) {
      const next = props.value.includes(val)
        ? props.value.filter((v) => v !== val)
        : [...props.value, val];
      props.onChange(next);
    } else {
      props.onChange(props.value === val ? undefined : val);
      setOpen(false);
      setSearch("");
    }
  };

  const selectClear = () => {
    if (isMulti(props)) props.onChange([]);
    else props.onChange(undefined);
    setOpen(false);
    setSearch("");
  };

  const isSelected = (val: string) =>
    isMulti(props) ? props.value.includes(val) : props.value === val;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-expanded={open}
          className={cn(
            "border-foreground/10 text-foreground hover:border-primary focus-visible:border-primary flex max-w-[260px] cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] bg-white/60 py-[6px] pr-2 pl-3 font-sans text-[0.75rem] font-medium transition-colors outline-none",
            props.className,
          )}
        >
          {triggerLabel}
          <ChevronsUpDown className="h-3 w-3 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align={props.align ?? "start"}
        sideOffset={6}
        style={{ width: props.contentWidth ?? 240 }}
        className="bg-card border-input rounded-xl border-[1.5px] p-0 shadow-[0_8px_24px_rgba(59,35,20,0.12)]"
      >
        {props.searchable && (
          <div className="border-border border-b p-2">
            <Input
              ref={inputRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="border-border placeholder:text-muted-foreground focus-visible:border-primary h-8 bg-white/70 text-[0.75rem] focus-visible:ring-0"
            />
          </div>
        )}
        <div
          className="max-h-[280px] overflow-y-auto py-1"
          onWheel={(e) => e.stopPropagation()}
        >
          {!isMulti(props) && props.clearLabel && (
            <PickerItem
              label={props.clearLabel}
              selected={props.value === undefined}
              onClick={selectClear}
            />
          )}
          {isMulti(props) && props.value.length > 0 && (
            <PickerItem
              label="Clear all"
              selected={false}
              onClick={selectClear}
            />
          )}
          {filtered.length === 0 ? (
            <div className="text-muted-foreground px-3 py-4 text-center text-[0.75rem] italic">
              No matches.
            </div>
          ) : (
            filtered.map((o) => (
              <PickerItem
                key={o.value}
                label={o.label}
                count={o.count}
                selected={isSelected(o.value)}
                onClick={() => toggle(o.value)}
              />
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

function renderSingleTrigger(props: SingleProps): React.ReactNode {
  if (props.value === undefined) {
    return <span className="truncate">{props.placeholder}</span>;
  }
  const opt = props.options.find((o) => o.value === props.value);
  return <span className="truncate">{opt?.label ?? props.value}</span>;
}

function renderMultiTrigger(props: MultiProps): React.ReactNode {
  if (props.value.length === 0) {
    return (
      <span className="text-muted-foreground truncate">
        {props.emptyLabel ?? props.placeholder}
      </span>
    );
  }
  if (props.value.length === 1) {
    const opt = props.options.find((o) => o.value === props.value[0]);
    return <span className="truncate">{opt?.label ?? props.value[0]}</span>;
  }
  return (
    <span className="truncate">
      {props.placeholder}{" "}
      <span className="text-muted-foreground font-mono text-[0.625rem]">
        ({props.value.length})
      </span>
    </span>
  );
}

function PickerItem({
  label,
  count,
  selected,
  onClick,
}: {
  label: string;
  count?: number;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2 px-3 py-[7px] text-left text-[0.75rem] transition-colors",
        selected
          ? "bg-primary/10 text-rust font-semibold"
          : "text-foreground hover:bg-foreground/4 hover:text-rust",
      )}
    >
      <Check
        className={cn("h-3 w-3", selected ? "opacity-100" : "opacity-0")}
      />
      <span className="flex-1 truncate">{label}</span>
      {count != null && (
        <span className="text-muted-foreground shrink-0 font-mono text-[0.625rem]">
          {count}
        </span>
      )}
    </button>
  );
}
