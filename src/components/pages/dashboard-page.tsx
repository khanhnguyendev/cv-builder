'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layouts/app-shell';
import { TopBar } from '@/components/ui/navigation/top-bar';
import { Avatar } from '@/components/ui/data-display/avatar';
import { Divider } from '@/components/ui/typography/divider';
import { Button } from '@/components/ui/forms/button';
import { Card } from '@/components/ui/data-display/card';
import { SearchInput } from '@/components/ui/forms/search-input';
import { SegmentedControl } from '@/components/ui/forms/segmented-control';
import {
  PopoverMenuItem,
} from '@/components/ui/navigation/popover-menu';
import {
  CVCard,
  CVListRow,
  CVListHeader,
} from '@/components/patterns';
import type { MiniCVPreviewProps, MiniCVVariant } from '@/components/patterns/mini-cv-preview';
import type { BadgeTone } from '@/components/ui/data-display/badge';
import {
  ArrowUpDown,
  ChevronDown,
  Copy,
  Download,
  FileJson,
  FileText,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  Table,
  Trash2,
  Upload,
} from '@/components/ui/icons';

interface DashboardCV {
  id: string;
  title: string;
  templateLabel: string;
  templateTone: BadgeTone;
  pages: string;
  edited: string;
  previewProps: MiniCVPreviewProps;
}

const SAMPLE_CVS: DashboardCV[] = [
  {
    id: '1',
    title: 'Nguyên — Senior Engineer (Grab)',
    templateLabel: 'Classic · ATS',
    templateTone: 'success',
    pages: '2 pages',
    edited: 'Edited 2h ago',
    previewProps: {
      variant: 'classic',
      name: 'Nguyên K. Nguyên',
      role: 'Senior Software Engineer',
      contact: 'Hà Nội, Việt Nam · ngokhanhnguyen97@gmail.com',
    },
  },
  {
    id: '2',
    title: 'Nguyên — Tech Lead (Sea)',
    templateLabel: 'Modern · ATS',
    templateTone: 'success',
    pages: '1 page',
    edited: 'Edited yesterday',
    previewProps: {
      variant: 'modern',
      name: 'Nguyên K. Nguyên',
      role: 'Tech Lead',
      contact: 'Singapore · Remote',
    },
  },
  {
    id: '3',
    title: 'Nguyễn Khánh Nguyên — CV (Tiếng Việt)',
    templateLabel: 'Classic · ATS',
    templateTone: 'success',
    pages: '2 pages',
    edited: 'Edited 3d ago',
    previewProps: {
      variant: 'classic',
      name: 'Nguyễn Khánh Nguyên',
      role: 'Kỹ sư phần mềm cấp cao',
      contact: 'Hà Nội, Việt Nam · +84 90 123 4567',
    },
  },
  {
    id: '4',
    title: 'Backend Engineer — FPT',
    templateLabel: 'Modern · ATS',
    templateTone: 'success',
    pages: '1 page',
    edited: 'Edited 1w ago',
    previewProps: {
      variant: 'modern',
      name: 'Nguyên K. Nguyên',
      role: 'Backend Engineer',
      contact: 'Hà Nội, Việt Nam',
    },
  },
  {
    id: '5',
    title: 'Untitled CV',
    templateLabel: 'Creative · Non-ATS',
    templateTone: 'warning',
    pages: '1 page',
    edited: 'Edited 5m ago',
    previewProps: {
      variant: 'creative',
      name: 'Nguyên K. Nguyên',
      role: 'Product Engineer',
      contact: 'Hà Nội, Việt Nam',
    },
  },
];

function CardMenu() {
  return (
    <>
      <PopoverMenuItem icon={<Pencil className="h-4 w-4" />}>Rename</PopoverMenuItem>
      <PopoverMenuItem icon={<Copy className="h-4 w-4" />}>Duplicate</PopoverMenuItem>
      <PopoverMenuItem icon={<Download className="h-4 w-4" />}>Download PDF</PopoverMenuItem>
      <PopoverMenuItem icon={<FileJson className="h-4 w-4" />}>Export JSON</PopoverMenuItem>
      <PopoverMenuItem icon={<Table className="h-4 w-4" />}>Export CSV</PopoverMenuItem>
      <PopoverMenuItem
        tone="danger"
        divider
        icon={<Trash2 className="h-4 w-4" />}
      >
        Delete
      </PopoverMenuItem>
    </>
  );
}

export interface DashboardPageProps {
  className?: string;
}

export function DashboardPage({ className }: DashboardPageProps) {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <AppShell
      className={className}
      topBar={
        <TopBar
          variant="app"
          right={
            <>
              <nav className="flex items-center gap-5 mr-3 text-ds-sm">
                <a
                  href="#"
                  className="text-content-secondary hover:text-content-primary transition-colors duration-ds-fast"
                >
                  My CVs
                </a>
                <a
                  href="#"
                  className="text-content-secondary hover:text-content-primary transition-colors duration-ds-fast"
                >
                  Templates
                </a>
                <a
                  href="#"
                  className="text-content-secondary hover:text-content-primary transition-colors duration-ds-fast"
                >
                  Help
                </a>
              </nav>
              <Divider orientation="vertical" />
              <Avatar size={34} initials="NN" />
            </>
          }
        />
      }
    >
      <div className="max-w-[1200px] mx-auto px-8 pt-10 pb-24">
        {/* Page header */}
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div className="min-w-0">
            <h1 className="font-display text-ds-3xl font-semibold tracking-ds-display">
              My CVs
            </h1>
            <p className="text-ds-base text-content-secondary mt-2">
              Create as many as you need — one per job application if you like.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="md"
              leadingIcon={<Upload className="h-4 w-4" />}
            >
              Import JSON
            </Button>
            <Button size="md" leadingIcon={<Plus className="h-4 w-4" />}>
              New CV
            </Button>
          </div>
        </div>

        {/* Filter row */}
        <div className="flex items-center justify-between gap-4 mt-8 flex-wrap">
          <SearchInput
            placeholder="Search CVs…"
            className="max-w-[360px]"
            wrapperClassName="max-w-[360px] w-[360px]"
          />
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              leadingIcon={<ArrowUpDown className="h-4 w-4" />}
              trailingIcon={<ChevronDown className="h-4 w-4" />}
            >
              Recently edited
            </Button>
            <SegmentedControl
              value={view}
              onChange={(v) => setView(v as 'grid' | 'list')}
              options={[
                {
                  value: 'grid',
                  icon: <LayoutGrid className="h-4 w-4" />,
                  ariaLabel: 'Grid view',
                },
                {
                  value: 'list',
                  icon: <List className="h-4 w-4" />,
                  ariaLabel: 'List view',
                },
              ]}
            />
          </div>
        </div>

        {/* Content */}
        <div className="mt-8">
          {view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAMPLE_CVS.map((cv) => (
                <CVCard
                  key={cv.id}
                  id={cv.id}
                  title={cv.title}
                  templateLabel={cv.templateLabel}
                  templateTone={cv.templateTone}
                  pages={cv.pages}
                  edited={cv.edited}
                  previewProps={cv.previewProps}
                  menu={<CardMenu />}
                />
              ))}
            </div>
          ) : (
            <Card padding="none">
              <CVListHeader />
              {SAMPLE_CVS.map((cv) => (
                <CVListRow
                  key={cv.id}
                  id={cv.id}
                  title={cv.title}
                  templateLabel={cv.templateLabel}
                  templateTone={cv.templateTone}
                  templateVariant={cv.previewProps.variant as MiniCVVariant}
                  pages={cv.pages}
                  edited={cv.edited}
                />
              ))}
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
