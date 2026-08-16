import { Button } from '@/components/ui/forms/button';
import { EmptyState } from '@/components/ui/feedback/empty-state';
import { ArrowLeft, FileText } from '@/components/ui/icons';

export interface NotFoundPageProps {
  className?: string;
}

export function NotFoundPage({ className }: NotFoundPageProps) {
  return (
    <div
      className={
        'bg-surface-page min-h-screen flex items-center justify-center p-8 ' +
        (className ?? '')
      }
    >
      <EmptyState
        icon={<FileText className="h-8 w-8" />}
        iconTone="neutral"
        title="Page not found"
        description="The link may be broken, or the page may have moved."
        action={
          <Button leadingIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to dashboard
          </Button>
        }
        secondaryAction={<Button variant="ghost">Report this</Button>}
      />
    </div>
  );
}
