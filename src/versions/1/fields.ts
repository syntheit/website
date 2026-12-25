import "./fields.css";

/** The four stripes and cream, as a background with its text colour. */
export const FIELDS = {
  brown: "bg-foreground text-card",
  burnt: "bg-(--field-burnt) text-card",
  orange: "bg-stripe-orange text-foreground",
  amber: "bg-stripe-amber text-foreground",
  cream: "bg-card text-foreground",
} as const;
export type FieldColor = keyof typeof FIELDS;
