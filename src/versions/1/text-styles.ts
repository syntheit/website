import { h2 as base } from "@/components/ui/text-styles";

/** Stops growing at a big font size before its longest word would break. */
export const h2 = `${base} max-md:text-[min(2rem,10.5vw)]`;
