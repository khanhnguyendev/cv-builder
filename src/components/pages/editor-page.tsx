'use client';

import { useState } from 'react';
import { EditorShell } from '@/components/layouts/editor-shell';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { Wordmark } from '@/components/ui/typography/wordmark';
import { Breadcrumb } from '@/components/ui/navigation/breadcrumb';
import { SaveIndicator } from '@/components/ui/feedback/save-indicator';
import { Badge } from '@/components/ui/data-display/badge';
import { Button } from '@/components/ui/forms/button';
import { SplitButton } from '@/components/ui/forms/split-button';
import { PopoverMenuItem } from '@/components/ui/navigation/popover-menu';
import { Avatar } from '@/components/ui/data-display/avatar';
import { SectionCard } from '@/components/ui/data-display/section-card';
import { FormField } from '@/components/ui/forms/form-field';
import { Input } from '@/components/ui/forms/input';
import { Textarea } from '@/components/ui/forms/textarea';
import { Checkbox } from '@/components/ui/forms/checkbox';
import { Chip } from '@/components/ui/data-display/chip';
import {
  EditorSidebar,
  PreviewToolbar,
  PaperPreview,
} from '@/components/patterns';
import type { MiniCVVariant } from '@/components/patterns/mini-cv-preview';
import {
  ArrowLeft,
  Briefcase,
  Download,
  Eye,
  FileJson,
  FileText,
  GraduationCap,
  Languages,
  Sparkles,
  Table,
  User,
  Wrench,
} from '@/components/ui/icons';

export interface EditorPageProps {
  className?: string;
}

export function EditorPage({ className }: EditorPageProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const [template, setTemplate] = useState<MiniCVVariant>('classic');
  const [zoom, setZoom] = useState(100);
  const [currentlyHere, setCurrentlyHere] = useState(false);

  return (
    <EditorShell
      className={className}
      topBar={
        <TopBar
          variant="editor"
          left={
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                leadingIcon={<ArrowLeft className="h-4 w-4" />}
                aria-label="Back to dashboard"
              />
              <Wordmark size="md" />
              <Breadcrumb
                items={[
                  { label: 'Documents', href: '#' },
                  { label: 'Nguyên — Senior Engineer', current: true },
                ]}
              />
            </div>
          }
          right={
            <div className="flex items-center gap-3">
              <SaveIndicator status="saved" savedAt="just now" />
              <Badge tone="accent">Classic · ATS</Badge>
              <Button
                variant="secondary"
                size="sm"
                leadingIcon={<Eye className="h-4 w-4" />}
              >
                Preview PDF
              </Button>
              <SplitButton
                label="Export"
                leadingIcon={<Download className="h-4 w-4" />}
                onClick={() => {}}
                menuOpen={exportOpen}
                onMenuToggle={() => setExportOpen((v) => !v)}
                size="sm"
              >
                <div className="w-[180px] rounded-ds-lg border border-stroke-subtle bg-surface-overlay p-1.5 shadow-ds-lg">
                  <PopoverMenuItem icon={<FileText className="h-4 w-4" />}>
                    Download PDF
                  </PopoverMenuItem>
                  <PopoverMenuItem icon={<FileJson className="h-4 w-4" />}>
                    Export JSON
                  </PopoverMenuItem>
                  <PopoverMenuItem icon={<Table className="h-4 w-4" />}>
                    Export CSV
                  </PopoverMenuItem>
                </div>
              </SplitButton>
              <Avatar size={32} initials="NN" />
            </div>
          }
        />
      }
      sidebar={
        <EditorSidebar
          template={template}
          onTemplateChange={setTemplate}
          atsStatus="clear"
          atsFindings={[]}
          sections={[
            {
              id: 'personal',
              icon: <User className="h-4 w-4" />,
              label: 'Personal info',
              percent: 100,
              active: true,
            },
            {
              id: 'summary',
              icon: <Sparkles className="h-4 w-4" />,
              label: 'Summary',
              percent: 80,
            },
            {
              id: 'work',
              icon: <Briefcase className="h-4 w-4" />,
              label: 'Work experience',
              percent: 100,
            },
            {
              id: 'education',
              icon: <GraduationCap className="h-4 w-4" />,
              label: 'Education',
              percent: 100,
            },
            {
              id: 'skills',
              icon: <Wrench className="h-4 w-4" />,
              label: 'Skills',
              percent: 60,
            },
            {
              id: 'languages',
              icon: <Languages className="h-4 w-4" />,
              label: 'Languages',
              percent: 0,
            },
          ]}
        />
      }
      form={
        <div className="p-6 space-y-4">
          <SectionCard title="Personal info" icon={<User className="h-4 w-4" />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField label="Full name" htmlFor="pi-name" className="md:col-span-2">
                <Input id="pi-name" defaultValue="Nguyễn Khánh Nguyên" />
              </FormField>
              <FormField label="Headline / role" htmlFor="pi-role" className="md:col-span-2">
                <Input id="pi-role" defaultValue="Senior Software Engineer" />
              </FormField>
              <FormField label="Email" htmlFor="pi-email">
                <Input
                  id="pi-email"
                  type="email"
                  defaultValue="ngokhanhnguyen97@gmail.com"
                />
              </FormField>
              <FormField label="Phone" htmlFor="pi-phone">
                <Input id="pi-phone" defaultValue="+84 90 123 4567" />
              </FormField>
              <FormField label="Location" htmlFor="pi-location" className="md:col-span-2">
                <Input id="pi-location" defaultValue="Hà Nội, Việt Nam" />
              </FormField>
            </div>
          </SectionCard>

          <SectionCard
            title="Summary"
            icon={<Sparkles className="h-4 w-4" />}
            wordCount={42}
          >
            <Textarea
              defaultValue="Senior software engineer with 8+ years shipping consumer products at scale…"
              minRows={4}
            />
          </SectionCard>

          <SectionCard
            title="Work experience"
            icon={<Briefcase className="h-4 w-4" />}
          >
            <div className="rounded-ds-md border border-stroke-subtle p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Job title" htmlFor="job-title">
                  <Input id="job-title" defaultValue="Senior Software Engineer" />
                </FormField>
                <FormField label="Company" htmlFor="job-company">
                  <Input id="job-company" defaultValue="Grab" />
                </FormField>
                <FormField label="Start date" htmlFor="job-start">
                  <Input id="job-start" defaultValue="Jan 2022" />
                </FormField>
                <FormField label="End date" htmlFor="job-end">
                  <Input
                    id="job-end"
                    defaultValue="Present"
                    disabled={currentlyHere}
                  />
                </FormField>
              </div>
              <Checkbox
                label="I currently work here"
                checked={currentlyHere}
                onChange={(e) => setCurrentlyHere(e.target.checked)}
              />

              <div className="space-y-2">
                <label className="block text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary">
                  Bullets
                </label>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-content-tertiary shrink-0"
                  />
                  <Input
                    className="flex-1"
                    wrapperClassName="flex-1"
                    defaultValue="Led migration of payments service from monolith to microservices, cutting p99 latency by 38%."
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-content-tertiary shrink-0"
                  />
                  <Input
                    className="flex-1"
                    wrapperClassName="flex-1"
                    defaultValue="Mentored 4 mid-level engineers; two promoted to senior within a year."
                  />
                </div>
                <Chip variant="add-dashed" onClick={() => {}}>
                  Add bullet
                </Chip>
              </div>
            </div>
          </SectionCard>

          <div className="flex items-center gap-2 flex-wrap pt-2">
            <span className="text-ds-xs font-semibold uppercase tracking-ds-wide text-content-tertiary mr-1">
              Add section
            </span>
            <Chip variant="add-dashed" onClick={() => {}}>
              Education
            </Chip>
            <Chip variant="add-dashed" onClick={() => {}}>
              Skills
            </Chip>
            <Chip variant="add-dashed" onClick={() => {}}>
              Languages
            </Chip>
            <Chip variant="add-dashed" onClick={() => {}}>
              Projects
            </Chip>
            <Chip variant="add-dashed" onClick={() => {}}>
              Awards
            </Chip>
          </div>
        </div>
      }
      preview={
        <>
          <PreviewToolbar
            templateLabel="Classic"
            templateTone="accent"
            pageIndex={1}
            pageTotal={2}
            zoom={zoom}
            onZoomChange={setZoom}
            mode="screen"
            onModeChange={() => {}}
          />
          <div className="flex-1 min-h-0 overflow-auto p-8">
            <PaperPreview scale={zoom / 100}>
              <div className="px-16 py-14">
                <header>
                  <h1 className="font-display font-semibold text-[22pt] leading-tight tracking-[-0.01em] text-neutral-900">
                    Nguyễn Khánh Nguyên
                  </h1>
                  <p className="text-[11pt] text-neutral-600 mt-1">
                    Senior Software Engineer
                  </p>
                  <p className="text-[9.5pt] text-neutral-500 mt-1">
                    Hà Nội, Việt Nam · ngokhanhnguyen97@gmail.com · +84 90 123 4567
                  </p>
                </header>

                <div className="h-px bg-neutral-200 my-6" />

                <section className="space-y-2">
                  <h2 className="text-[9pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    Summary
                  </h2>
                  <p className="text-[10.5pt] leading-relaxed text-neutral-800">
                    Senior software engineer with 8+ years shipping consumer
                    products at scale. Comfortable across the stack, most at home
                    where reliability, performance, and product craft meet.
                  </p>
                </section>

                <section className="space-y-3 mt-6">
                  <h2 className="text-[9pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    Experience
                  </h2>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <div className="text-[11pt] font-semibold text-neutral-900">
                          Senior Software Engineer · Grab
                        </div>
                        <div className="text-[10pt] text-neutral-600">
                          Singapore · Remote
                        </div>
                      </div>
                      <div className="text-[9.5pt] text-neutral-500 tabular-nums">
                        Jan 2022 — Present
                      </div>
                    </div>
                    <ul className="mt-2 space-y-1 pl-4 list-disc marker:text-neutral-400">
                      <li className="text-[10.5pt] text-neutral-800 leading-relaxed">
                        Led migration of payments service from monolith to
                        microservices, cutting p99 latency by 38%.
                      </li>
                      <li className="text-[10.5pt] text-neutral-800 leading-relaxed">
                        Mentored 4 mid-level engineers; two promoted to senior
                        within a year.
                      </li>
                    </ul>
                  </div>
                </section>

                <section className="space-y-2 mt-6">
                  <h2 className="text-[9pt] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    Skills
                  </h2>
                  <p className="text-[10.5pt] leading-relaxed text-neutral-800">
                    TypeScript · React · Node.js · Go · PostgreSQL · Kafka ·
                    AWS · Kubernetes · GraphQL · Observability
                  </p>
                </section>
              </div>
            </PaperPreview>
          </div>
        </>
      }
    />
  );
}
