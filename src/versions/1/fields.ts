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

/** The same on one side of 1024px only. */
export const PHONE_FIELDS: Record<FieldColor, string> = {
  brown: "max-lg:bg-foreground max-lg:text-card",
  burnt: "max-lg:bg-(--field-burnt) max-lg:text-card",
  orange: "max-lg:bg-stripe-orange max-lg:text-foreground",
  amber: "max-lg:bg-stripe-amber max-lg:text-foreground",
  cream: "max-lg:bg-card max-lg:text-foreground",
};
export const LG_FIELDS: Record<FieldColor, string> = {
  brown: "lg:bg-foreground lg:text-card",
  burnt: "lg:bg-(--field-burnt) lg:text-card",
  orange: "lg:bg-stripe-orange lg:text-foreground",
  amber: "lg:bg-stripe-amber lg:text-foreground",
  cream: "lg:bg-card lg:text-foreground",
};
