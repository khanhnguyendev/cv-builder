import { Button } from '@/components/ui/forms/button';
import { EmptyState } from '@/components/ui/feedback/empty-state';
import { AlertTriangle, RotateCcw } from '@/components/ui/icons';

export interface ErrorPageProps {
  className?: string;
}

export function ErrorPage({ className }: ErrorPageProps) {
  return (
    <div
      className={
        'bg-surface-page min-h-screen flex items-center justify-center p-8 ' +
        (className ?? '')
      }
    >
      <EmptyState
        icon={<AlertTriangle className="h-8 w-8" />}
        iconTone="warning"
        title="Something went wrong"
        description="We hit an unexpected error. Try again — or head back to your dashboard."
        action={
          <Button leadingIcon={<RotateCcw className="h-4 w-4" />}>
            Try again
          </Button>
        }
        secondaryAction={<Button variant="ghost">Back to dashboard</Button>}
      />
    </div>
  );
}
