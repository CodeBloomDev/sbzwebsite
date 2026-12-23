import mark from "@/assets/logo/shaheb-bazaar_mark.svg";
import land from "@/assets/world-map.svg";
import styles from "./about.module.css";
import { mapHeight, mapWidth, project } from "./projection";

const labelSides = {
  left: "top-1/2 right-full mr-1.5 -translate-y-1/2 lg:mr-3",
  above: "bottom-full left-0 mb-1 lg:mb-2",
  below: "top-full left-0 mt-1 lg:mt-2",
  // Beside the pin, or under it on phones, where there is no room to the right.
  right: "top-full left-0 mt-1 sm:top-1/2 sm:left-full sm:mt-0 sm:ml-2 sm:-translate-y-1/2 lg:ml-3",
  rightCentered:
    "top-full left-1/2 mt-1 -translate-x-1/2 sm:top-1/2 sm:left-full sm:mt-0 sm:ml-2 sm:translate-x-0 sm:-translate-y-1/2 lg:ml-3",
};

const dubai = project(25.2, 55.3);
// Placeholder locations pending client confirmation. Each pin marks the middle of a region.
const locations = [
  { name: "North America", side: "below", ...project(41, -98) },
  { name: "Europe", side: "above", ...project(50, 11) },
  { name: "MENA", side: "left", ...project(26, 24) },
  { name: "Far East", side: "rightCentered", ...project(37, 111) },
  { name: "Indian Subcontinent", side: "right", ...project(22, 79) },
  { name: "Central Asia", side: "above", ...project(46, 67) },
  { name: "Africa", side: "left", ...project(-1, 21) },
] as const;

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

export function Network() {
  return (
    <section
      aria-labelledby="network-title"
      className={`${styles.network} bg-cream py-14 lg:py-20`}
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="network-title" className="font-display text-4xl lg:text-6xl">
          Our Network
        </h2>
      </div>
      {/* Phones show 120 W to 140 E, so the pins do not crowd together. */}
      <div
        className="relative mx-auto mt-8 max-w-[90rem] max-sm:-ml-[18.8%] max-sm:w-[138.5%] lg:mt-4"
        style={{ aspectRatio: `${mapWidth} / ${mapHeight}` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand-gold/30"
          style={{ mask: `url(${land.src}) center / 100% 100% no-repeat` }}
        />
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${mapWidth} ${mapHeight}`}
          className="absolute inset-0 size-full fill-none stroke-primary [stroke-width:1] sm:[stroke-width:0.5]"
        >
          {locations.map((location) => (
            <path key={location.name} d={route(location)} pathLength="1" className={styles.route} />
          ))}
        </svg>
        <ul className="font-display text-[0.8125rem] leading-none font-bold sm:text-base lg:text-2xl">
          {locations.map(({ name, side, ...point }) => (
            <li
              key={name}
              className="absolute size-2 -translate-1/2 rounded-full bg-primary ring-2 ring-cream lg:size-3.5 lg:ring-4"
              style={place(point)}
            >
              <span className={`absolute w-max max-w-20 sm:max-w-none ${labelSides[side]}`}>
                {name}
              </span>
            </li>
          ))}
          <li className="absolute -translate-1/2" style={place(dubai)}>
            <img
              src={mark.src}
              alt="Shaheb Bazaar"
              className="size-8 rounded-full bg-background object-contain p-1.5 ring-2 ring-primary lg:size-16 lg:p-3"
            />
            <span className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 lg:mt-2.5">
              Dubai
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
