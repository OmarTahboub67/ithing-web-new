import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { buttonStyles } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { getContactChannels, getOffices, getServices } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { LocalTime } from "./LocalTime";

const digits = (phone: string) => phone.replace(/\D/g, "");

export async function Contact() {
  const locale = await getLocale();
  const [t, { contactForm }, services, offices, channels] = await Promise.all([
    getTranslations("contact"),
    getMessages(),
    getServices(locale),
    getOffices(locale),
    getContactChannels(),
  ]);

  return (
    <section id="contact" className="band">
      <div className="wrap grid gap-[clamp(24px,4vw,56px)] nav:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <SectionHeader title={t("title")} lead={t("lead")} stacked />
          <NextIntlClientProvider messages={{ contactForm }}>
            <ContactForm
              interests={services.map(({ id, title }) => ({ id, title }))}
            />
          </NextIntlClientProvider>
        </div>
        <div className="grid content-start gap-4">
          {offices.map((office) => (
            <div
              key={office.id}
              className="rounded-[20px] border border-line bg-card p-[22px]"
            >
              <h3 className="mb-2 flex items-baseline justify-between gap-3 text-xl/(--leading-heading)">
                {office.name}
                <LocalTime timeZone={office.timeZone} />
              </h3>
              <p className="text-muted">{office.address}</p>
              <a
                href={`tel:+${digits(office.phone)}`}
                dir="ltr"
                className="mt-1.5 inline-block font-medium underline"
              >
                {office.phone}
              </a>
            </div>
          ))}
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`https://wa.me/${digits(channels.whatsapp)}`}
              dir="ltr"
              className={buttonStyles({ variant: "secondary" })}
            >
              {t("whatsapp")}
            </a>
            <a
              href={`mailto:${channels.email}`}
              dir="ltr"
              className={buttonStyles({ variant: "secondary" })}
            >
              {channels.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
