import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { HIGHLIGHT_PATH, LAND_PATH } from "./hero-map-paths";

// The highest point of the route, in view box units.
const LOGO = { x: 252.2, y: 190.7, width: 84, height: 84 };

export function HeroMap() {
  const t = useTranslations("hero.map");

  return (
    <div
      role="img"
      aria-label={t("label")}
      className="relative aspect-square overflow-hidden rounded-panel bg-card"
    >
      <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="absolute inset-0 size-full"
      >
        <defs>
          <mask
            id="hero-route-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="600"
            height="600"
          >
            <rect width="600" height="600" fill="#fff" />
            <circle cx="302.1" cy="224.5" r="48" fill="#000" />
          </mask>
        </defs>
        <g strokeWidth="1" strokeLinejoin="round">
          <path d={LAND_PATH} className="fill-land stroke-card" />
          <path
            d={HIGHLIGHT_PATH}
            strokeOpacity=".55"
            className="fill-hl stroke-red"
          />
        </g>
        <path
          d="M102 219.7Q302.1 149.7 502.1 378.9"
          mask="url(#hero-route-mask)"
          fill="none"
          strokeWidth="2"
          strokeDasharray="2 7"
          strokeLinecap="round"
          className="animate-route stroke-route"
        />
        <image href="/brand/logo-mark.png" {...LOGO} className="dark:hidden" />
        <image
          href="/brand/logo-mark-dark.png"
          {...LOGO}
          className="hidden dark:inline"
        />
      </svg>
      <Pin
        city={t("amman")}
        role={t("ammanRole")}
        className="top-[36.6%] left-[17%]"
      />
      <Pin
        city={t("dubai")}
        role={t("dubaiRole")}
        className="top-[63.1%] left-[83.7%]"
      />
    </div>
  );
}

/** Placed with physical left/top, because the map does not mirror in Arabic. */
function Pin({
  city,
  role,
  className,
}: {
  city: string;
  role: string;
  className: string;
}) {
  return (
    <div
      dir="ltr"
      className={cn(
        "absolute -translate-x-1/2 translate-y-[calc(-100%-16px)] rounded-full bg-surface px-4 py-2 text-center text-[15px] font-semibold whitespace-nowrap text-ink shadow-[0_8px_24px_rgb(0_0_0/.08)] max-[521px]:px-3 max-[521px]:py-1.5 max-[521px]:text-[13px]",
        className,
      )}
    >
      <span className="absolute top-[calc(100%+16px)] left-1/2 size-3 -translate-1/2 rounded-full bg-route shadow-[0_0_0_5px] shadow-route/20" />
      {city}
      <span className="block text-[13px] leading-[1.2] font-normal text-muted max-[521px]:text-xs/[1.2]">
        {role}
      </span>
      <span className="absolute top-full left-1/2 size-2.5 -translate-1/2 rotate-45 rounded-[2px] bg-surface" />
    </div>
  );
}
