"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/button";

/** The "Talk to an Expert" button, and the short contact form it opens. */
export function TalkToExpert({
  size,
  className,
}: {
  size?: "default" | "compact";
  className?: string;
}) {
  const t = useTranslations("expert");
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Opened after the form has rendered, so focus lands on its first field.
  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
  }, [isOpen]);

  return (
    <>
      <Button
        size={size}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className={className}
      >
        {t("button")}
      </Button>
      {isOpen && (
        <dialog
          ref={dialog}
          aria-labelledby={titleId}
          onClose={() => setIsOpen(false)}
          onClick={(event) => {
            // A click on the dialog itself is a click on the backdrop.
            if (event.target === event.currentTarget) dialog.current?.close();
          }}
          className="m-auto max-h-[calc(100dvh-32px)] w-[min(600px,calc(100vw-32px))] rounded-panel border border-line bg-card text-ink backdrop:bg-[rgb(0_0_0/.45)]"
        >
          <div className="relative p-[clamp(22px,4vw,36px)]">
            <h2 id={titleId} className="mb-2 pe-12 text-[28px]">
              {t("button")}
            </h2>
            <p className="mb-6 text-muted">{t("lead")}</p>
            <ContactForm />
            <Button
              variant="quiet"
              size="compact"
              aria-label={t("close")}
              onClick={() => dialog.current?.close()}
              className="absolute end-4 top-4 w-10 bg-surface px-0"
            >
              <X aria-hidden strokeWidth={1.8} className="size-5" />
            </Button>
          </div>
        </dialog>
      )}
    </>
  );
}
