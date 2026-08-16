import { PrintShell } from '@/components/layouts/print-shell';
import { PaperSheet } from '@/components/patterns/paper-sheet';
import { Button } from '@/components/ui/forms/button';
import { Kbd } from '@/components/ui/typography/kbd';
import { ArrowLeft, Download } from '@/components/ui/icons';

export interface PrintPageProps {
  className?: string;
}

export function PrintPage({ className }: PrintPageProps) {
  return (
    <PrintShell
      className={className}
      printMode={false}
      toolbar={
        <div className="flex items-center justify-between gap-4 h-[56px] px-6 border-b border-stroke-subtle bg-surface-raised">
          <div className="flex-1 flex items-center">
            <Button
              variant="ghost"
              size="sm"
              leadingIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to editor
            </Button>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <span className="text-ds-xs text-content-tertiary">
              Press <Kbd>⌘</Kbd> + <Kbd>P</Kbd> to print
            </span>
          </div>
          <div className="flex-1 flex items-center justify-end">
            <Button size="sm" leadingIcon={<Download className="h-4 w-4" />}>
              Download PDF
            </Button>
          </div>
        </div>
      }
    >
      <PaperSheet pageTag="Page 1 of 2">
        <div className="px-16 py-14">
          <header>
            <h1 className="font-display font-semibold text-[26pt] leading-tight tracking-[-0.01em] text-neutral-900">
              Nguyễn Khánh Nguyên
            </h1>
            <p className="text-[12pt] text-neutral-600 mt-1">
              Senior Software Engineer
            </p>
            <p className="text-[10pt] text-neutral-500 mt-2">
              Hà Nội, Việt Nam · ngokhanhnguyen97@gmail.com · +84 90 123 4567
            </p>
          </header>

          <div className="h-px bg-neutral-200 my-8" />

          <section className="space-y-3">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Summary
            </h2>
            <p className="text-[11pt] leading-relaxed text-neutral-800">
              Senior software engineer with 8+ years shipping consumer products
              at scale. Comfortable across the stack, most at home where
              reliability, performance, and product craft meet. Recent focus on
              payments platforms and developer experience.
            </p>
          </section>

          <section className="space-y-4 mt-8">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Experience
            </h2>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[11.5pt] font-semibold text-neutral-900">
                    Senior Software Engineer · Grab
                  </div>
                  <div className="text-[10pt] text-neutral-600">
                    Singapore · Remote
                  </div>
                </div>
                <div className="text-[10pt] text-neutral-500 tabular-nums whitespace-nowrap">
                  Jan 2022 — Present
                </div>
              </div>
              <ul className="mt-2 space-y-1.5 pl-5 list-disc marker:text-neutral-400">
                <li className="text-[11pt] text-neutral-800 leading-relaxed">
                  Led migration of payments service from monolith to
                  microservices, cutting p99 latency by 38%.
                </li>
                <li className="text-[11pt] text-neutral-800 leading-relaxed">
                  Mentored 4 mid-level engineers; two promoted to senior within
                  a year.
                </li>
                <li className="text-[11pt] text-neutral-800 leading-relaxed">
                  Owned observability rollout across 12 services; on-call pages
                  dropped 60% quarter over quarter.
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[11.5pt] font-semibold text-neutral-900">
                    Software Engineer · Sea
                  </div>
                  <div className="text-[10pt] text-neutral-600">
                    Singapore
                  </div>
                </div>
                <div className="text-[10pt] text-neutral-500 tabular-nums whitespace-nowrap">
                  Jun 2019 — Dec 2021
                </div>
              </div>
              <ul className="mt-2 space-y-1.5 pl-5 list-disc marker:text-neutral-400">
                <li className="text-[11pt] text-neutral-800 leading-relaxed">
                  Shipped merchant dashboard used by 200k+ small businesses
                  across SEA.
                </li>
                <li className="text-[11pt] text-neutral-800 leading-relaxed">
                  Rebuilt search relevance stack; conversion up 14%.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-2 mt-8">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Skills
            </h2>
            <p className="text-[11pt] leading-relaxed text-neutral-800">
              TypeScript · React · Node.js · Go · PostgreSQL · Kafka · AWS ·
              Kubernetes · GraphQL · Observability
            </p>
          </section>
        </div>
      </PaperSheet>

      <PaperSheet pageTag="Page 2 of 2">
        <div className="px-16 py-14">
          <section className="space-y-4">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Education
            </h2>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[11.5pt] font-semibold text-neutral-900">
                    B.Sc. Computer Science
                  </div>
                  <div className="text-[10pt] text-neutral-600">
                    Hanoi University of Science and Technology
                  </div>
                </div>
                <div className="text-[10pt] text-neutral-500 tabular-nums whitespace-nowrap">
                  2013 — 2017
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4 mt-8">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Projects
            </h2>
            <div>
              <div className="text-[11.5pt] font-semibold text-neutral-900">
                Open-source CV Builder
              </div>
              <p className="text-[11pt] leading-relaxed text-neutral-800 mt-1">
                A privacy-first CV builder with local-first storage, ATS-safe
                templates, and one-click PDF export. Built with Next.js and
                React Server Components.
              </p>
            </div>
          </section>

          <section className="space-y-2 mt-8">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Languages
            </h2>
            <p className="text-[11pt] leading-relaxed text-neutral-800">
              Vietnamese (native) · English (professional)
            </p>
          </section>

          <section className="space-y-2 mt-8">
            <h2 className="text-[9.5pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
              Awards
            </h2>
            <ul className="pl-5 list-disc marker:text-neutral-400 space-y-1.5">
              <li className="text-[11pt] text-neutral-800 leading-relaxed">
                Grab Engineering Excellence Award — 2023
              </li>
              <li className="text-[11pt] text-neutral-800 leading-relaxed">
                Sea Hackathon Winner — 2020
              </li>
            </ul>
          </section>
        </div>
      </PaperSheet>
    </PrintShell>
  );
}
