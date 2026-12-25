# Design versions

Dev only. The bar at the top of the page picks a version with `?v=a&ink=faded`.
Production always renders "Now", the page in `src/app`.

## Add a page to a version

1. Write the page in the version's folder, e.g. `src/versions/a/about.tsx`,
   with a default export. It can be a server or client component, and gets the
   same props as the real page.
2. List it in `src/versions/a/index.ts`:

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
<main className="min-h-screen overflow-x-clip bg-background">
  <Shell>
    <Bend corner="br" className="absolute top-0 left-0 h-96" style={{ width: "var(--port)" }} />
    <Navbar />
    <section className="relative px-gutter">…</section>
  </Shell>
  <Footer />
</main>
```

To carry on into an S-curve, overlap the straight parts and stop each `Bend`
before the other one starts to curve:

```tsx
<Bend corner="br" className="absolute top-0 h-96"
  style={{ left: "calc(var(--gutter) + var(--bend))", right: "calc(100% - var(--port))" }} />
<Bend corner="tl" inner="amber" className="absolute left-gutter h-96"
  style={{ top: "calc(24rem - var(--band))", right: "calc(100% - var(--port) + var(--bend))" }} />
```

- `Shell`: the 1400px container. Pad sections with `px-gutter`.
- `var(--port)`: distance from the left of the parent to the right edge of the
  stripes beside Contact. Works in `Shell` or in any full-width parent. To
  start stripes there, use `left: calc(var(--port) - var(--band))`.
- `Bend`: one corner, stretched to fill its box. `--band` is the width of the
  four stripes and `--bend` the outer radius of a corner.
- `strandPath` / `bandPaths`: the same geometry as SVG paths, for diagrams.
  Colour them with `stroke-stripe-*` classes.
- Ink: stripes follow the full/faded switch. `ink` on a `Bend`, or `data-ink`
  on any wrapper, overrides it. The site default is `SITE_INK`.
- Colours: `text-muted-foreground` for body text, `text-rust` for orange text.
  `primary` is for fills only.

## Delete it all

Move the chosen pages into `src/app`, then remove this folder, the `versioned`
and `versionedSlot` calls, the dev branch in `src/app/layout.tsx`, and
`versionRedirects` and the `src/versions` exclude in `next.config.js`.
