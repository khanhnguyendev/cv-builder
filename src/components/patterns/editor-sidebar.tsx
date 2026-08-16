'use client';

import { type ReactNode } from 'react';
import {
  Sidebar,
  SidebarSection,
  SidebarNavItem,
} from '@/components/ui/navigation/sidebar';
import {
  TemplatePicker,
  type TemplateOption,
} from '@/components/patterns/template-picker';
import {
  ATSCheckCard,
  type ATSFinding,
  type ATSStatus,
} from '@/components/patterns/ats-check-card';
import type { MiniCVVariant } from '@/components/patterns/mini-cv-preview';

export interface EditorSidebarSection {
  id: string;
  icon: ReactNode;
  label: string;
  percent?: number;
  active?: boolean;
  onClick?: () => void;
}

export interface EditorSidebarProps {
  template: MiniCVVariant;
  onTemplateChange: (v: MiniCVVariant) => void;
  templates?: TemplateOption[];
  atsStatus: ATSStatus;
  atsScore?: number;
  atsFindings?: ATSFinding[];
  sections: EditorSidebarSection[];
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  className?: string;
}

export function EditorSidebar({
  template,
  onTemplateChange,
  templates,
  atsStatus,
  atsScore,
  atsFindings,
  sections,
  collapsed,
  onToggleCollapsed,
  className,
}: EditorSidebarProps) {
  return (
    <Sidebar
      collapsed={collapsed}
      onToggleCollapsed={onToggleCollapsed}
      className={className}
    >
      <SidebarSection title="Template">
        <TemplatePicker
          value={template}
          onChange={onTemplateChange}
          templates={templates}
        />
      </SidebarSection>

      <SidebarSection title="ATS check">
        <ATSCheckCard
          status={atsStatus}
          score={atsScore}
          findings={atsFindings}
        />
      </SidebarSection>

      <SidebarSection title="Sections">
        <div className="flex flex-col gap-0.5">
          {sections.map((s) => (
            <SidebarNavItem
              key={s.id}
              icon={s.icon}
              label={s.label}
              active={s.active}
              onClick={s.onClick}
              meta={
                typeof s.percent === 'number' ? (
                  <span className="text-content-tertiary text-ds-xs tabular-nums">
                    {s.percent}%
                  </span>
                ) : undefined
              }
            />
          ))}
        </div>
      </SidebarSection>
    </Sidebar>
  );
}
