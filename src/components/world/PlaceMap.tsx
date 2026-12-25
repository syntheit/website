"use client";

import {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useEffect,
  useState,
} from "react";
import Map, { Source, Layer, Popup, type MapRef } from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import type {
  Map as MapInstance,
  GeoJSONSource,
  ExpressionSpecification,
  MapMouseEvent,
  MapGeoJSONFeature,
  PointLike,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Place } from "@/types/world";
import { button } from "@/components/ui/text-styles";
import { cn } from "@/lib/utils";
import { categoryLabel, countryLabel } from "@/lib/world-labels";
import { isRoomy } from "./is-roomy";
import { CATEGORY_COLOR, UNCATEGORIZED_COLOR, ICON_PATHS } from "./place-icons";

// maplibre 6 resolves its worker via import.meta.url, which points at a bundled
// chunk under Next. Point it at the worker emitted as a static asset instead.
if (typeof window !== "undefined") {
  setWorkerUrl(
    new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href,
  );
}

export interface MapView {
  center: [lng: number, lat: number];
  zoom: number;
}

export interface PlaceMapHandle {
  flyTo: (target: { lat: number; lng: number; zoom?: number }) => void;
  getView: () => MapView | null;
  setView: (view: MapView) => void;
}

const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

type PointLikeBox = [PointLike, PointLike];

// ── SVG / icon building ─────────────────────────────────────────────────

const ICON_RENDER_SIZE = 64;

const SVG_DEFS = `<defs><filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0.5" stdDeviation="0.8" flood-color="#000" flood-opacity="0.35"/></filter></defs>`;

function buildPinSvg(category: string, color: string): string {
  const iconPaths = ICON_PATHS[category];
  const iconBlock = iconPaths
    ? `<g transform="translate(8 8) scale(0.667)" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${iconPaths}</g>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ICON_RENDER_SIZE}" height="${ICON_RENDER_SIZE}" viewBox="0 0 32 32">${SVG_DEFS}<circle cx="16" cy="16" r="13" fill="${color}" stroke="white" stroke-width="1.5" filter="url(#s)"/>${iconBlock}</svg>`;
}

function buildUncategorizedSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${ICON_RENDER_SIZE}" height="${ICON_RENDER_SIZE}" viewBox="0 0 32 32">${SVG_DEFS}<circle cx="16" cy="16" r="9" fill="${UNCATEGORIZED_COLOR}" stroke="white" stroke-width="1.5" filter="url(#s)"/></svg>`;
}

async function svgToImage(svg: string): Promise<HTMLImageElement> {
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image(ICON_RENDER_SIZE, ICON_RENDER_SIZE);
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("svg load failed"));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ── Map expressions ─────────────────────────────────────────────────────

// icon-size is a layout property — MapLibre forbids feature-state expressions
// here, so the selected-pin emphasis lives entirely in the halo layer (which
// is paint, where feature-state IS allowed).
const PIN_SIZE_EXPRESSION: ExpressionSpecification = [
  "interpolate",
  ["linear"],
  ["zoom"],
  2,
  0.18,
  4,
  0.22,
  7,
  0.3,
  10,
  0.4,
  14,
  0.55,
];

const HALO_RADIUS_EXPRESSION: ExpressionSpecification = [
  "case",
  ["boolean", ["feature-state", "selected"], false],
  26,
  ["boolean", ["feature-state", "hovered"], false],
  18,
  0,
];

const FALLBACK_COLOR_EXPRESSION: ExpressionSpecification = (() => {
  const branches: (string | ExpressionSpecification)[] = [];
  for (const [cat, color] of Object.entries(CATEGORY_COLOR)) {
    branches.push(["==", ["get", "category"], cat] as ExpressionSpecification);
    branches.push(color);
  }
  return ["case", ...branches, UNCATEGORIZED_COLOR] as ExpressionSpecification;
})();

type Bounds = [[west: number, south: number], [east: number, north: number]];

function boundsOf(places: Place[]): Bounds | null {
  let minLng = Infinity,
    minLat = Infinity,
    maxLng = -Infinity,
    maxLat = -Infinity;
  for (const p of places) {
    if (p.lng < minLng) minLng = p.lng;
    if (p.lng > maxLng) maxLng = p.lng;
    if (p.lat < minLat) minLat = p.lat;
    if (p.lat > maxLat) maxLat = p.lat;
  }
  if (!isFinite(minLng)) return null;
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

/** Moves the map so it shows all of `places`. */
function fitPlaces(map: MapInstance, places: Place[], duration: number) {
  const bounds = boundsOf(places);
  if (!bounds) return;
  const roomy = isRoomy();
  if (roomy || bounds[1][0] - bounds[0][0] < 180) {
    const padding = roomy ? 60 : 40;
    map.fitBounds(bounds, { padding, duration, maxZoom: 13 });
    return;
  }
  // The whole world is too small to read on a phone. Show the Americas and
  // Europe, where most of the places are.
  const { clientWidth, clientHeight } = map.getContainer();
  const pxPerDegree = Math.min(clientWidth / 137, clientHeight / 150);
  map.easeTo({
    center: [-48, 10],
    zoom: Math.log2((pxPerDegree * 360) / 512),
    duration,
  });
}

// ── Component ───────────────────────────────────────────────────────────

interface Props {
  places: Place[];
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
  initialViewState?: { longitude: number; latitude: number; zoom: number };
  autoFit?: boolean;
  /** The map can't be shown. */
  onFail?: () => void;
  /** Part of a page that scrolls, so on touch it takes two fingers to pan. */
  embedded?: boolean;
  /** Where to put a selected place, in px from the middle of the map, when
   *  its details cover part of it. */
  selectedOffset?: () => [x: number, y: number];
  /** Fires on load and after every pan/zoom with the current map bounds, so the
   *  list can narrow to what's actually on screen. */
  onViewportChange?: (bounds: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  }) => void;
}

const SOURCE_ID = "places";
const PIN_LAYER = "places-pin";
const FALLBACK_LAYER = "places-fallback";
const CLUSTER_LAYER = "clusters";

const PlaceMapView = forwardRef<
  PlaceMapHandle,
  Props & { onRetry: () => void }
>(function PlaceMapView(
  {
    places,
    selectedId,
    hoveredId,
    onSelect,
    onHover,
    initialViewState,
    autoFit = true,
    embedded = false,
    selectedOffset,
    onViewportChange,
    onFail,
    onRetry,
  },
  forwardedRef,
) {
  const mapRef = useRef<MapRef | null>(null);
  const aliveRef = useRef(true);
  const [iconsLoaded, setIconsLoaded] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  useImperativeHandle(
    forwardedRef,
    () => ({
      flyTo: ({ lat, lng, zoom }) => {
        const map = mapRef.current?.getMap();
        if (!map) return;
        map.flyTo({
          center: [lng, lat],
          zoom: zoom ?? Math.max(map.getZoom(), 12),
          duration: 800,
        });
      },
      getView: () => {
        const map = mapRef.current?.getMap();
        if (!map) return null;
        return { center: map.getCenter().toArray(), zoom: map.getZoom() };
      },
      setView: (view) => {
        mapRef.current?.getMap().jumpTo(view);
      },
    }),
    [],
  );

  // `Map` (the react-map-gl component) shadows the global constructor in this
  // module, so build the lookup with the global explicitly.
  const placeById = useMemo(
    () =>
      new globalThis.Map<string, Place>(places.map((p) => [p.id, p] as const)),
    [places],
  );

  const geojson = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: places.map((p) => ({
        type: "Feature" as const,
        id: p.id,
        geometry: { type: "Point" as const, coordinates: [p.lng, p.lat] },
        properties: {
          id: p.id,
          name: p.name,
          category: p.category ?? "_uncategorized",
          status: p.status,
        },
      })),
    }),
    [places],
  );

  // Auto-fit on filter change. The first fit happens when the map loads.
  const readyRef = useRef(false);
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (autoFit && map && readyRef.current) fitPlaces(map, places, 800);
  }, [places, autoFit]);

  // Fly to selected place. Keyed on selectedId only — we don't want to re-fly
  // when the places prop changes (e.g. a background revalidation), so the map
  // is read from the ref rather than the reactive `placeById`.
  const placeByIdRef = useRef(placeById);
  placeByIdRef.current = placeById;
  const selectedOffsetRef = useRef(selectedOffset);
  selectedOffsetRef.current = selectedOffset;
  useEffect(() => {
    if (!selectedId) return;
    const place = placeByIdRef.current.get(selectedId);
    if (!place) return;
    const map = mapRef.current?.getMap();
    if (!map) return;
    map.flyTo({
      center: [place.lng, place.lat],
      zoom: Math.max(map.getZoom(), 14),
      offset: selectedOffsetRef.current?.() ?? [0, 0],
      duration: 800,
    });
  }, [selectedId]);

  // Report the visible bounds on load and after every move, so the list can
  // track the viewport (zoom in → list narrows to what's on screen).
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map || !onViewportChange) return;
    const emit = () => {
      const b = map.getBounds();
      onViewportChange({
        minLat: b.getSouth(),
        maxLat: b.getNorth(),
        minLng: b.getWest(),
        maxLng: b.getEast(),
      });
    };
    map.on("moveend", emit);
    if (state === "ready") emit();
    return () => {
      map.off("moveend", emit);
    };
    // `state`, because there is no map yet on the first run.
  }, [onViewportChange, state]);

  // Drive map highlight via feature-state — no paint re-evaluation, no React
  // churn from interaction state. Two effects, one per highlight kind. Each
  // tracks its "previously set" id in a ref so it can clear it on change.
  const lastSelectedFsId = useRef<string | null>(null);
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const setSafe = (id: string, state: Record<string, unknown>) => {
      try {
        map.setFeatureState({ source: SOURCE_ID, id }, state);
      } catch {
        // Feature may no longer be in the source (filtered out).
      }
    };
    if (lastSelectedFsId.current && lastSelectedFsId.current !== selectedId) {
      setSafe(lastSelectedFsId.current, { selected: false });
    }
    if (selectedId) setSafe(selectedId, { selected: true });
    lastSelectedFsId.current = selectedId;
  }, [selectedId]);

  const lastHoveredFsId = useRef<string | null>(null);
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const setSafe = (id: string, state: Record<string, unknown>) => {
      try {
        map.setFeatureState({ source: SOURCE_ID, id }, state);
      } catch {
        /* feature gone */
      }
    };
    if (lastHoveredFsId.current && lastHoveredFsId.current !== hoveredId) {
      setSafe(lastHoveredFsId.current, { hovered: false });
    }
    if (hoveredId) setSafe(hoveredId, { hovered: true });
    lastHoveredFsId.current = hoveredId;
  }, [hoveredId]);

  // No WebGL, or the map's style couldn't be fetched. Later errors are single
  // tiles, and the map copes with those.
  const handleError = () => {
    if (state !== "loading") return;
    setState("failed");
    onFail?.();
  };

  // Register category icons once the style is loaded.
  const handleLoad = () => {
    setState("ready");
    const map = mapRef.current?.getMap();
    if (!map) return;
    readyRef.current = true;
    if (autoFit) fitPlaces(map, places, 0);
    // Starts open and covers a third of the map on a phone.
    if (!isRoomy()) {
      map
        .getContainer()
        .querySelector(".maplibregl-ctrl-attrib")
        ?.classList.remove("maplibregl-compact-show");
    }
    const tasks: Promise<void>[] = [];
    const swallow = (e: unknown) => {
      void e;
    };
    const registerImage = (name: string, svg: string) => {
      if (map.hasImage(name)) return;
      tasks.push(
        svgToImage(svg)
          .then((img) => {
            if (!aliveRef.current || map.hasImage(name)) return;
            map.addImage(name, img, { pixelRatio: 2 });
          })
          .catch(swallow),
      );
    };
    for (const [cat, color] of Object.entries(CATEGORY_COLOR)) {
      registerImage(`pin-${cat}`, buildPinSvg(cat, color));
    }
    registerImage("pin-_uncategorized", buildUncategorizedSvg());

    void Promise.all(tasks).then(() => {
      if (aliveRef.current) setIconsLoaded(true);
    });
  };

  // Hover + click interaction. Driven by our own queryRenderedFeatures with
  // try/catch — bypasses react-map-gl's interactiveLayerIds path, which lets
  // synchronous MapLibre throws (empty vector tile decode) escape into the
  // Next dev overlay.
  useEffect(() => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const pinLayers = iconsLoaded ? [PIN_LAYER] : [FALLBACK_LAYER];

    const safeQuery = (
      point: PointLike | PointLikeBox,
      layers: string[],
    ): MapGeoJSONFeature[] => {
      try {
        return map.queryRenderedFeatures(point, { layers });
      } catch {
        return [];
      }
    };

    // Pins are smaller than a finger, so a tap takes the closest one within
    // reach of it.
    const fingertip = ({ x, y }: { x: number; y: number }): PointLikeBox => [
      [x - 18, y - 18],
      [x + 18, y + 18],
    ];
    const closestTo = (
      point: { x: number; y: number },
      pins: MapGeoJSONFeature[],
    ) => {
      const distance = (pin: MapGeoJSONFeature) => {
        if (pin.geometry.type !== "Point") return Infinity;
        const at = map.project(pin.geometry.coordinates as [number, number]);
        return Math.hypot(at.x - point.x, at.y - point.y);
      };
      return [...pins].sort((a, b) => distance(a) - distance(b))[0];
    };

    let lastHoverId: string | null = null;
    const setHover = (next: string | null) => {
      if (next === lastHoverId) return;
      lastHoverId = next;
      onHover(next);
    };

    const onMouseMove = (e: MapMouseEvent) => {
      // Skip hover detection while the user is panning/zooming. mousemove
      // fires at 60Hz during drag — running queryRenderedFeatures and React
      // state updates per frame on dense data (e.g. Buenos Aires) is the
      // single biggest source of pan/zoom jank. isMoving() covers both user
      // gestures and programmatic flyTo animations.
      if (map.isMoving()) return;

      const onCluster = safeQuery(e.point, [CLUSTER_LAYER]).length > 0;
      if (onCluster) {
        map.getCanvas().style.cursor = "pointer";
        setHover(null);
        return;
      }
      const pin = safeQuery(e.point, pinLayers)[0];
      if (pin?.properties?.id != null) {
        map.getCanvas().style.cursor = "pointer";
        setHover(String(pin.properties.id));
      } else {
        map.getCanvas().style.cursor = "";
        setHover(null);
      }
    };

    const onMouseLeave = () => {
      map.getCanvas().style.cursor = "";
      setHover(null);
    };

    // When pan/zoom starts, immediately drop hover state so a stale popup
    // doesn't ride along with the move.
    const onMoveStart = () => {
      map.getCanvas().style.cursor = "";
      setHover(null);
    };

    // Click handlers are sync wrappers around async work so MapLibre's
    // event system (which expects void returns) doesn't see a Promise.
    const expandCluster = async (cluster: MapGeoJSONFeature): Promise<void> => {
      const clusterId = cluster.properties?.cluster_id as number | undefined;
      const src = map.getSource(SOURCE_ID);
      if (
        clusterId == null ||
        !src ||
        !("getClusterExpansionZoom" in src) ||
        cluster.geometry?.type !== "Point"
      ) {
        return;
      }
      try {
        const zoom = await (src as GeoJSONSource).getClusterExpansionZoom(
          clusterId,
        );
        map.flyTo({
          center: cluster.geometry.coordinates as [number, number],
          zoom,
          duration: 600,
        });
      } catch {
        /* benign */
      }
    };

    const onClick = (e: MapMouseEvent) => {
      const cluster = safeQuery(e.point, [CLUSTER_LAYER])[0];
      if (cluster) {
        void expandCluster(cluster);
        return;
      }
      const pin = isTouch()
        ? closestTo(e.point, safeQuery(fingertip(e.point), pinLayers))
        : safeQuery(e.point, pinLayers)[0];
      onSelect(pin?.properties?.id != null ? String(pin.properties.id) : null);
    };

    // A tap sends a mousemove too, and the popup would stay behind.
    if (!isTouch()) map.on("mousemove", onMouseMove);
    map.on("mouseout", onMouseLeave);
    map.on("movestart", onMoveStart);
    map.on("click", onClick);

    return () => {
      map.off("mousemove", onMouseMove);
      map.off("mouseout", onMouseLeave);
      map.off("movestart", onMoveStart);
      map.off("click", onClick);
    };
  }, [iconsLoaded, onHover, onSelect]);

  // Hover popup, driven by hoveredId (set either by map mousemove or by list
  // hover). Suppressed when the hovered place is the selected one.
  const hoveredPlace =
    hoveredId && hoveredId !== selectedId
      ? (placeById.get(hoveredId) ?? null)
      : null;

  return (
    <>
      <Map
        ref={mapRef}
        initialViewState={
          initialViewState ?? { longitude: -20, latitude: 20, zoom: 1.6 }
        }
        mapStyle="https://tiles.openfreemap.org/styles/positron"
        style={{ width: "100%", height: "100%" }}
        // No interactiveLayerIds: we do our own queryRenderedFeatures with
        // try/catch so MapLibre's empty-tile decode throws don't escape.
        onLoad={handleLoad}
        onError={handleError}
        cooperativeGestures={
          embedded && typeof window !== "undefined" && isTouch()
        }
        cursor="default"
        attributionControl={{ compact: true }}
      >
        <Source
          id={SOURCE_ID}
          type="geojson"
          data={geojson}
          promoteId="id"
          cluster
          clusterMaxZoom={6}
          clusterRadius={50}
        >
          <Layer
            id={CLUSTER_LAYER}
            type="circle"
            filter={["has", "point_count"]}
            paint={{
              // --rust: white numbers need the darker orange.
              "circle-color": "#963608",
              "circle-stroke-width": 2.5,
              "circle-stroke-color": "rgba(255,255,255,0.92)",
              "circle-radius": [
                "step",
                ["get", "point_count"],
                14,
                10,
                18,
                50,
                24,
                200,
                30,
                500,
                36,
              ],
              "circle-opacity": 0.95,
            }}
          />
          <Layer
            id="cluster-count"
            type="symbol"
            filter={["has", "point_count"]}
            layout={{
              "text-field": ["get", "point_count_abbreviated"],
              "text-size": [
                "step",
                ["get", "point_count"],
                12,
                10,
                13,
                50,
                14,
                200,
                15,
              ],
              "text-font": ["Noto Sans Bold"],
              "text-allow-overlap": true,
            }}
            paint={{ "text-color": "#FFFFFF" }}
          />
          <Layer
            id="places-halo"
            type="circle"
            filter={["!", ["has", "point_count"]]}
            paint={{
              "circle-color": "#3B2314",
              "circle-opacity": 0.18,
              "circle-radius": HALO_RADIUS_EXPRESSION,
            }}
          />
          <Layer
            id="favorite-ring"
            type="circle"
            filter={[
              "all",
              ["!", ["has", "point_count"]],
              ["==", ["get", "status"], "favorite"],
            ]}
            paint={{
              "circle-color": "rgba(0,0,0,0)",
              "circle-stroke-width": 2,
              "circle-stroke-color": "#E8C95A",
              "circle-radius": [
                "interpolate",
                ["linear"],
                ["zoom"],
                2,
                5,
                6,
                9,
                10,
                13,
                14,
                17,
              ],
            }}
          />
          {!iconsLoaded && (
            <Layer
              id={FALLBACK_LAYER}
              type="circle"
              filter={["!", ["has", "point_count"]]}
              paint={{
                "circle-color": FALLBACK_COLOR_EXPRESSION,
                "circle-radius": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  2,
                  3,
                  14,
                  7,
                ],
                "circle-stroke-width": 1,
                "circle-stroke-color": "#FFFFFF",
                "circle-opacity": 0.9,
              }}
            />
          )}
          {iconsLoaded && (
            <Layer
              id={PIN_LAYER}
              type="symbol"
              filter={["!", ["has", "point_count"]]}
              layout={{
                "icon-image": [
                  "concat",
                  "pin-",
                  ["coalesce", ["get", "category"], "_uncategorized"],
                ],
                "icon-size": PIN_SIZE_EXPRESSION,
                "icon-allow-overlap": true,
                "icon-ignore-placement": true,
              }}
              paint={{
                "icon-opacity": [
                  "case",
                  ["==", ["get", "status"], "want-to-go"],
                  0.55,
                  1.0,
                ],
              }}
            />
          )}
        </Source>

        {hoveredPlace && (
          <Popup
            longitude={hoveredPlace.lng}
            latitude={hoveredPlace.lat}
            anchor="bottom"
            offset={18}
            closeButton={false}
            closeOnClick={false}
            className="place-hover-popup"
          >
            <div className="max-w-[240px] px-3 py-2">
              {hoveredPlace.category && (
                <div className="text-rust mb-[2px] text-[0.75rem] font-medium">
                  {categoryLabel(hoveredPlace.category)}
                </div>
              )}
              <div className="text-foreground font-serif text-[0.875rem] leading-tight font-bold">
                {hoveredPlace.name}
              </div>
              <div className="text-muted-foreground mt-[2px] flex items-center gap-1 text-[0.6875rem]">
                <span>{countryLabel(hoveredPlace.country)}</span>
                {hoveredPlace.status === "visited" && (
                  <>
                    <span className="opacity-50">·</span>
                    <span className="text-[#5C8B5C]">visited</span>
                  </>
                )}
                {hoveredPlace.status === "want-to-go" && (
                  <>
                    <span className="opacity-50">·</span>
                    <span className="italic">want to go</span>
                  </>
                )}
                {hoveredPlace.status === "favorite" && (
                  <>
                    <span className="opacity-50">·</span>
                    <span className="text-rust font-semibold">★ favorite</span>
                  </>
                )}
              </div>
              {hoveredPlace.address && (
                <div className="text-muted-foreground mt-1 truncate text-[0.625rem] opacity-80">
                  {hoveredPlace.address}
                </div>
              )}
              {hoveredPlace.note && (
                <div className="text-foreground mt-1 line-clamp-2 text-[0.6875rem] leading-snug italic">
                  {hoveredPlace.note}
                </div>
              )}
            </div>
          </Popup>
        )}
      </Map>
      {state !== "ready" && (
        <div className="bg-card text-muted-foreground absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 pb-20 text-center text-[1rem]">
          {state === "loading" ? (
            <p>Loading the map…</p>
          ) : (
            <>
              <p>The map didn&apos;t load.</p>
              <button
                onClick={onRetry}
                className={cn(button, "cursor-pointer")}
              >
                Try again
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
});

export const PlaceMap = forwardRef<PlaceMapHandle, Props>(
  function PlaceMap(props, ref) {
    const [attempt, setAttempt] = useState(0);
    return (
      <PlaceMapView
        key={attempt}
        ref={ref}
        {...props}
        onRetry={() => setAttempt((n) => n + 1)}
      />
    );
  },
);
