import mark from "@/assets/logo/shaheb-bazaar_mark.svg";
import land from "@/assets/world-map.svg";
import { dubai, locations } from "./locations";
import styles from "./network-map.module.css";
import { mapHeight, mapWidth } from "./projection";

const labelSides = {
  left: "top-1/2 right-full mr-1.5 -translate-y-1/2 @min-[64rem]:mr-3",
  above: "bottom-full left-0 mb-1 @min-[64rem]:mb-2",
  below: "top-full left-0 mt-1 @min-[64rem]:mt-2",
  // Beside the pin, or under it on phones, where there is no room to the right.
  right:
    "top-full left-0 mt-1 @min-[40rem]:top-1/2 @min-[40rem]:left-full @min-[40rem]:mt-0 @min-[40rem]:ml-2 @min-[40rem]:-translate-y-1/2 @min-[64rem]:ml-3",
  rightCentered:
    "top-full left-1/2 mt-1 -translate-x-1/2 @min-[40rem]:top-1/2 @min-[40rem]:left-full @min-[40rem]:mt-0 @min-[40rem]:ml-2 @min-[40rem]:translate-x-0 @min-[40rem]:-translate-y-1/2 @min-[64rem]:ml-3",
};

const tones = {
  cream: { land: "bg-brand-gold/30", route: "stroke-primary", pin: "bg-primary ring-cream" },
  red: { land: "bg-white/20", route: "stroke-cream", pin: "bg-cream ring-primary" },
};

type Point = { x: number; y: number };

const place = ({ x, y }: Point) => ({
  left: `${(x / mapWidth) * 100}%`,
  top: `${(y / mapHeight) * 100}%`,
});

/** Route from Dubai, bowed toward the north like a flight path. */
function route({ x, y }: Point) {
  const bow = Math.hypot(x - dubai.x, y - dubai.y) * 0.25;
  return `M${dubai.x} ${dubai.y}Q${(x + dubai.x) / 2} ${(y + dubai.y) / 2 - bow} ${x} ${y}`;
}

/** World map of the network. Sizes follow the space it gets, not the screen, so it fits any column. */
export function NetworkMap({
  tone = "cream",
  drawOnLoad = false,
}: {
  tone?: keyof typeof tones;
  /** For a map at the top of a page, which is in view before any scrolling. */
  drawOnLoad?: boolean;
}) {
  const colors = tones[tone];
  return (
    <div className={`@container ${styles.map}`}>
      {/* Narrow maps show 120 W to 140 E, so the pins do not crowd together. */}
      <div
        className="relative mx-auto max-w-[90rem] @max-[40rem]:-ml-[18.8%] @max-[40rem]:w-[138.5%]"
        style={{ aspectRatio: `${mapWidth} / ${mapHeight}` }}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${colors.land}`}
          style={{ mask: `url(${land.src}) center / 100% 100% no-repeat` }}
        />
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${mapWidth} ${mapHeight}`}
          className={`absolute inset-0 size-full fill-none [stroke-width:1] @min-[40rem]:[stroke-width:0.5] ${colors.route}`}
        >
          {locations.map((location) => (
            <path
              key={location.name}
              d={route(location)}
              pathLength="1"
              className={drawOnLoad ? styles.routeOnLoad : styles.route}
            />
          ))}
        </svg>
        <ul
          aria-label="Our Network"
          className="font-display text-[0.8125rem] leading-none font-bold @min-[40rem]:text-base @min-[64rem]:text-2xl"
        >
          {locations.map(({ name, side, ...point }) => (
            <li
              key={name}
              className={`absolute size-2 -translate-1/2 rounded-full ring-2 @min-[64rem]:size-3.5 @min-[64rem]:ring-4 ${colors.pin}`}
              style={place(point)}
            >
              <span
                className={`absolute w-max max-w-20 @min-[40rem]:max-w-none ${labelSides[side]}`}
              >
                {name}
              </span>
            </li>
          ))}
          <li className="absolute -translate-1/2" style={place(dubai)}>
            <img
              src={mark.src}
              alt="Shaheb Bazaar"
              className="size-8 rounded-full bg-background object-contain p-1.5 ring-2 ring-primary @min-[64rem]:size-16 @min-[64rem]:p-3"
            />
            <span className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 @min-[64rem]:mt-2.5">
              Dubai
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
