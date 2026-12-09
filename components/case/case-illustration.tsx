import { MaticaMock } from "@/components/case/matica-mock";
import { PanelMock } from "@/components/case/panel-mock";
import { VaddarMock } from "@/components/case/vaddar-mock";
import type { IllustrationKind } from "@/content/cases";
import type { Locale } from "@/content/i18n";

// Drawn stand-in for a case cover, used until a real screenshot exists.
export function CaseIllustration({ kind, locale }: { kind: IllustrationKind; locale: Locale }) {
  if (kind === "matica-app") return <MaticaMock locale={locale} />;
  if (kind === "vaddar-comex") return <VaddarMock locale={locale} />;
  return <PanelMock locale={locale} />;
}
