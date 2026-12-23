"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { CaseCard, type CaseStudy } from "./CaseCard";

type Option = { id: string; name: string };
type Filter = "industry" | "service";

/** Case studies with filters. The choice is in the address, so it can be shared. */
export function CaseBrowser({
  cases,
  industries,
  services,
}: {
  cases: CaseStudy[];
  industries: Option[];
  services: Option[];
}) {
  const t = useTranslations("caseStudies");
  const params = useSearchParams();

  // Ignores anything in the address that is not one of the choices.
  const read = (filter: Filter, options: Option[]) =>
    options.find((option) => option.id === params.get(filter))?.id ?? null;
  const industry = read("industry", industries);
  const service = read("service", services);

  const results = cases.filter(
    (entry) =>
      (!industry || entry.industry === industry) &&
      (!service || entry.service === service),
  );

  function update(changes: Partial<Record<Filter, string | null>>) {
    const next = new URLSearchParams(params);
    for (const [filter, value] of Object.entries(changes)) {
      if (value) next.set(filter, value);
      else next.delete(filter);
    }
    const query = next.toString();
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname,
    );
  }

  return (
    <>
      <div className="mb-8 grid gap-5">
        <FilterGroup
          label={t("industry")}
          allLabel={t("all")}
          options={industries}
          selected={industry}
          onSelect={(value) => update({ industry: value })}
        />
        <FilterGroup
          label={t("service")}
          allLabel={t("all")}
          options={services}
          selected={service}
          onSelect={(value) => update({ service: value })}
        />
      </div>
      <p role="status" className="mb-5 text-muted">
        {results.length ? t("results", { count: results.length }) : t("empty")}
      </p>
      {results.length ? (
        <div className="grid gap-5 min-[601px]:grid-cols-2 nav:grid-cols-3">
          {results.map((entry) => (
            <CaseCard key={entry.id} entry={entry} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <Button
          variant="secondary"
          onClick={() => update({ industry: null, service: null })}
        >
          {t("clear")}
        </Button>
      )}
    </>
  );
}

function FilterGroup({
  label,
  allLabel,
  options,
  selected,
  onSelect,
}: {
  label: string;
  allLabel: string;
  options: Option[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2.5 font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {[{ id: null, name: allLabel }, ...options].map((option) => {
          const isSelected = option.id === selected;

          return (
            <Button
              key={option.id ?? "all"}
              variant="quiet"
              size="compact"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
              className={cn(isSelected && "border-red bg-red text-white")}
            >
              {option.name}
            </Button>
          );
        })}
      </div>
    </fieldset>
  );
}
