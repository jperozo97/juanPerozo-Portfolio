import type { Locale } from "@/content/i18n";
import { ui } from "@/content/ui";

// The six import phases and their chart colors, as in Vaddar's design system (dark theme).
const phaseColors = ["#9085E9", "#199E70", "#D95926", "#3987E5", "#D55181", "#008300"];

// Illustration of Vaddar's redesigned import file (COMEX), drawn with the product's
// dark-theme tokens: neutral surfaces, color only for phases and states. Sample data only.
// Fixed colors on purpose: it depicts another product, so it ignores the site theme.
export function VaddarMock({ locale }: { locale: Locale }) {
  const t = ui[locale].case.vaddarMock;
  const current = 3;

  return (
    <div
      role="img"
      aria-label={t.label}
      className="flex overflow-hidden rounded-2xl border border-line bg-[#0F0F10] text-[13px] text-[#F5F5F6]"
    >
      <div aria-hidden className="hidden w-[150px] shrink-0 flex-col gap-1 border-r border-[#2A2A2D] bg-[#141415] p-3 sm:flex">
        <span className="mb-3 px-2 text-[15px] font-bold tracking-[-0.02em]">vaddar</span>
        {t.modules.map((m, i) => (
          <span
            key={m}
            className={`rounded-lg px-2 py-1.5 ${i === 2 ? "bg-[#262629] font-semibold" : "text-[#8E8E94]"}`}
          >
            {m}
          </span>
        ))}
      </div>
      <div aria-hidden className="min-w-0 flex-1 p-4 sm:p-5">
        <p className="text-[12px] text-[#8E8E94]">{t.file}</p>
        <p className="mt-1 text-[18px] font-semibold tracking-[-0.01em]">{t.title}</p>

        <div className="mt-4 grid grid-cols-6 gap-1">
          {phaseColors.map((c, i) => (
            <span
              key={c}
              className="h-1.5 rounded-full"
              style={{ background: i <= current ? c : "#2A2A2D", opacity: i === current ? 0.55 : 1 }}
            />
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-6 gap-1 text-[11px] text-[#8E8E94]">
          {t.phases.map((p, i) => (
            <span key={p} className={`truncate ${i === current ? "font-semibold text-[#F5F5F6]" : ""}`}>
              {p}
            </span>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-[#2A2A2D] bg-[#1B1B1D] p-3.5">
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#BDBDC2] uppercase">{t.toFinish}</p>
          <ul className="mt-2.5 flex flex-col gap-2">
            {t.docs.map((d, i) => (
              <li key={d} className="flex items-center gap-2.5">
                <span
                  className={`grid size-4 shrink-0 place-items-center rounded-full text-[10px] ${
                    i < 2 ? "bg-[#199E70] text-[#0F0F10]" : "border border-dashed border-[#3B3B40]"
                  }`}
                >
                  {i < 2 ? "✓" : ""}
                </span>
                <span className={`min-w-0 flex-1 truncate ${i < 2 ? "text-[#BDBDC2]" : ""}`}>{d}</span>
                {i === 2 && (
                  <span className="shrink-0 rounded-full bg-[#262629] px-2.5 py-1 text-[12px] font-semibold">{t.upload}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-3 rounded-lg bg-[#3A2E12] px-3 py-2 text-[12px] text-[#F5C36B]">{t.waiting}</p>

        <div className="mt-4 flex justify-end">
          <span className="rounded-full border border-dashed border-[#3B3B40] px-4 py-2 text-[13px] font-semibold text-[#BDBDC2]">{t.finish}</span>
        </div>
      </div>
    </div>
  );
}
