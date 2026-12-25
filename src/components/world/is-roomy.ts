/** Same as the `roomy` variant in globals.css: room for a list beside the map. */
export const isRoomy = () =>
  window.matchMedia("(min-width: 48rem) and (min-height: 30rem)").matches;
