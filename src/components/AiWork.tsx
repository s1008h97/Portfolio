"use client";

// AI Code Verification Section
import { useLang } from "@/lib/i18n";
import { aiWork } from "@/data/portfolio";
import Section from "./Section";
import Reveal from "./Reveal";

export default function AiWork() {
  const { t } = useLang();
  return (
    <Section id="ai" label={t(aiWork.title)}>
      <Reveal>
        <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl md:leading-[1.3]">{t(aiWork.summary)}</p>
      </Reveal>
      <ol className="mt-12">
        {aiWork.cases.map((c, i) => (
          <li key={c.en} className="border-t border-line">
            <Reveal delay={i * 0.07} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
              <p className="font-serif text-lg italic text-muted">{t({ ko: "사례", en: "Case" })} {i + 1}</p>
              <p>{t(c)}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
