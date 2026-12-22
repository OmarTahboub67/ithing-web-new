import { getLocale, getTranslations } from "next-intl/server";
import { getStats } from "@/lib/content";

export async function Stats() {
  const [t, stats] = await Promise.all([
    getTranslations("stats"),
    getStats(await getLocale()),
  ]);

  return (
    <section
      aria-label={t("label")}
      className="gutter bg-card py-[clamp(36px,5vw,60px)]"
    >
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 min-[701px]:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="border-s border-tile ps-5">
            <strong className="block text-[clamp(36px,4.6vw,58px)] leading-none font-semibold">
              {stat.value}
              {stat.plus && <span className="text-red">+</span>}
            </strong>
            <span className="text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
