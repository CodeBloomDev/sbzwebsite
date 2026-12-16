import { MapPin } from "lucide-react";
import mark from "@/assets/logo/shaheb-bazaar_mark.svg";

// Placeholder locations pending client confirmation.
const locations = {
  left: ["North America", "Europe", "MENA"],
  right: ["Far East", "Indian Subcontinent", "Central Asia"],
  bottom: "Africa",
};

function Pin() {
  return <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary sm:size-5" />;
}

export function Network() {
  return (
    <section aria-labelledby="network-title" className="bg-cream pt-14 pb-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <h2 id="network-title" className="text-center font-display text-4xl md:text-5xl">
          Our Network
        </h2>
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-[35%_30%_35%] font-display text-base sm:grid-cols-[30%_40%_30%] sm:text-2xl">
          {(["left", "right"] as const).map((side) => (
            <ul
              key={side}
              className={`grid grid-rows-3 ${side === "right" ? "col-start-3 row-start-1" : ""}`}
            >
              {locations[side].map((name) => (
                <li
                  key={name}
                  className={`flex items-center gap-1 sm:gap-3 ${side === "left" ? "flex-row-reverse text-right" : ""}`}
                >
                  <Pin />
                  <span className="wrap-anywhere max-sm:text-sm">{name}</span>
                </li>
              ))}
            </ul>
          ))}
          <div className="relative col-start-2 row-start-1 grid h-72 place-items-center sm:h-80">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full fill-none stroke-brand-gold"
            >
              <path
                vectorEffect="non-scaling-stroke"
                d="M0 50 C110 50 95 150 200 150 S290 50 400 50 M0 150 H400 M0 250 C110 250 95 150 200 150 S290 250 400 250 M200 150 V300"
              />
            </svg>
            <div className="relative flex size-16 flex-col items-center justify-center gap-1 rounded-full border border-brand-gold bg-white ring-4 ring-cream sm:size-36 sm:gap-2">
              <img src={mark.src} alt="Shaheb Bazaar" className="size-7 sm:size-16" />
              <span className="font-sans text-[10px] uppercase tracking-widest sm:text-xs">
                Dubai
              </span>
            </div>
          </div>
          <div className="col-span-full flex flex-col items-center gap-1">
            <Pin />
            {locations.bottom}
          </div>
        </div>
      </div>
    </section>
  );
}
