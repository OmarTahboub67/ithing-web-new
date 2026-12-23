import { getLocale } from "next-intl/server";
import { getNavigation } from "@/lib/content";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { TalkToExpert } from "./TalkToExpert";
import { ThemeToggle } from "./ThemeToggle";

export async function Header() {
  const navigation = await getNavigation(await getLocale());

  return (
    <header className="gutter sticky top-0 z-10 border-b border-line bg-bg/92 backdrop-blur-sm">
      <div className="wrap flex min-h-[68px] items-center gap-3 menu:gap-4">
        <Logo showArabicName />
        <MainNav entries={navigation} />
        <ThemeToggle className="ms-auto menu:ms-0" />
        <LanguageSwitch className="hidden xs:inline-flex" />
        <TalkToExpert size="compact" className="hidden min-[581px]:inline-flex" />
        <MobileMenu entries={navigation} />
      </div>
    </header>
  );
}
