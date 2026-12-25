# Design versions

Dev only. The bar at the top of the page picks a version with `?v=1` or `?v=2`.
"Now" is the page in `src/app`, and production always renders that.

## Add a page to a version

1. Write the page in the version's folder, e.g. `src/versions/1/about.tsx`,
   with a default export. It can be a server or client component, and gets the
   same props as the real page.
2. List it in `src/versions/1/index.ts`:

   ```ts
   export const pages: VersionPages = {
     about: () => import("./about"),
   };
   ```

Pages you can list: `home`, `about`, `work`, `languages`, `photography`,
`resources`, `world`, `country`, `worldLayout` and `notFound`. Any page a version doesn't
list falls back to Now, and the bar says "not built".

The text for every page is in `src/content`. Import it from there and only decide
how it looks, so all versions say the same thing.

Keep everything a version needs in its own folder. Start a page from:

```tsx
<Page>
  <div className="relative">
    <Turn corner="bl" className="top-0 h-[124px] md:h-[184px]" />
    <Navbar />
    <h1 className={cn(h1, titleTop, "px-gutter relative")}>…</h1>
  </div>
  <section className="px-gutter relative">…</section>
  <Footer from="right" />
</Page>
```

- `Page`: the page with its 1400px `Shell`. Pad sections with `px-gutter`, and
  leave `pr-(--clear)` where the line runs down the right.
- `Turn`: a corner of the line at the port, beside Contact. Its other side runs
  off the screen unless `style` stops it with `left` or `right`. `Straight` is
  the line going straight down.
- `Footer`: brings the line back in from the left or the right and out through the
  bottom. Pick the side the line last left from.
- `text-styles.ts`: class names for titles, body text, links and buttons.
- `var(--port)`: distance from the left of the parent to the right edge of the
  stripes beside Contact. Works in `Shell` or in any full-width parent. To
  start stripes there, use `left: calc(var(--port) - var(--band))`.
- `Bend`: one corner anywhere, stretched to fill its box. `--band` is the width
  of the four stripes and `--bend` the outer radius of a corner. To carry on
  into an S-curve, overlap the straight parts, stop each one before the other
  starts to curve, and alternate `inner`.
- `strandPath` / `bandPaths`: the same geometry as SVG paths, for diagrams.
  Colour them with `stroke-stripe-*` classes.
- Colours: `text-muted-foreground` for body text, `text-rust` for orange text.
  White or cream text goes on `bg-foreground` or `bg-rust`, not on `bg-primary`.

## Delete it all

Move the chosen pages into `src/app`, then remove this folder, the `versioned`
and `versionedSlot` calls, the dev branch in `src/app/layout.tsx`, and
`versionRedirects` and the `src/versions` exclude in `next.config.js`.
