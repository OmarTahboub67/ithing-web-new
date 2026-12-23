import type { Locale } from "@/i18n/routing";
import { cases } from "@/content/cases";
import { contactChannels, offices } from "@/content/company";
import { navigation } from "@/content/navigation";
import { partners } from "@/content/partners";
import { steps } from "@/content/process";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { stats } from "@/content/stats";
import { industries, serviceLines } from "@/content/taxonomy";

// The only way pages read content. The functions are async so that a CMS can
// replace the files in src/content without changing any page.

export async function getNavigation(locale: Locale) {
  return navigation.map((entry) => ({
    slug: entry.slug,
    label: entry.label[locale],
    href: `/${entry.slug}`,
    items: entry.items?.map((item) => ({
      slug: item.slug,
      label: item.label[locale],
      href: `/${entry.slug}/${item.slug}`,
    })),
  }));
}

/** The choices for filtering case studies. */
export async function getCaseFilters(locale: Locale) {
  const toOptions = (list: Record<string, Record<Locale, string>>) =>
    Object.entries(list).map(([id, name]) => ({ id, name: name[locale] }));

  return {
    industries: toOptions(industries),
    services: toOptions(serviceLines),
  };
}

export async function getStats(locale: Locale) {
  return stats.map((stat) => ({ ...stat, label: stat.label[locale] }));
}

export async function getServices(locale: Locale) {
  return services.map((service) => ({
    ...service,
    title: service.title[locale],
    summary: service.summary[locale],
  }));
}

export async function getSteps(locale: Locale) {
  return steps.map((step) => ({
    ...step,
    title: step.title[locale],
    summary: step.summary[locale],
  }));
}

export async function getCases(locale: Locale) {
  return cases.map((entry) => ({
    ...entry,
    industryName: industries[entry.industry][locale],
    result: entry.result[locale],
    title: entry.title[locale],
    summary: entry.summary[locale],
  }));
}

export async function getPartners(locale: Locale) {
  return partners.map((partner) => ({
    ...partner,
    name: partner.name[locale],
    sector: partner.sector[locale],
    initials: getInitials(partner.name.en),
  }));
}

export async function getProjects(locale: Locale) {
  return projects.map((project) => ({
    ...project,
    name: project.name[locale],
    description: project.description[locale],
    screenshot: project.screenshot && {
      ...project.screenshot,
      alt: project.screenshot.alt[locale],
    },
  }));
}

export async function getOffices(locale: Locale) {
  return offices.map((office) => ({
    ...office,
    name: office.name[locale],
    address: office.address[locale],
  }));
}

export async function getContactChannels() {
  return contactChannels;
}

/** Stands in for a partner logo: the first letters of the first two main words. */
function getInitials(englishName: string) {
  return englishName
    .split(/\s+/)
    .filter((word) => !/^(of|and|the)$/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}
