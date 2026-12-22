import {
  ChartColumn,
  Cloud,
  Compass,
  Layers,
  Link as LinkIcon,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeader } from "@/components/ui/section-header";
import type { ServiceIcon } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { getServices } from "@/lib/content";

const ICONS: Record<ServiceIcon, LucideIcon> = {
  compass: Compass,
  layers: Layers,
  link: LinkIcon,
  chart: ChartColumn,
  cloud: Cloud,
  rocket: Rocket,
};

export async function Services() {
  const [t, services] = await Promise.all([
    getTranslations("services"),
    getServices(await getLocale()),
  ]);

  return (
    <section id="services" className="band">
      <div className="wrap">
        <SectionHeader title={t("title")} lead={t("lead")} />
        <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line min-[561px]:grid-cols-2 min-[901px]:grid-cols-3">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon];
            const featured = index === 0;

            return (
              <Link
                key={service.id}
                href={{ pathname: "/", hash: "contact" }}
                className={cn(
                  "flex min-h-[250px] flex-col gap-3 p-[clamp(22px,3vw,34px)] transition-colors duration-200 focus-visible:-outline-offset-6",
                  featured
                    ? "bg-red text-white focus-visible:outline-white"
                    : "bg-card hover:bg-bg",
                )}
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.6}
                  className={cn("size-11", !featured && "text-red")}
                />
                <h3 className="text-[22px]">{service.title}</h3>
                <p className={featured ? "text-on-red" : "text-muted"}>
                  {service.summary}
                </p>
                <span className="mt-auto font-medium">
                  {t("discuss")} <Arrow />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
