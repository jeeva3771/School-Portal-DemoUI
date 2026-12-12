import { SearchX } from 'lucide-react';
import { Button, EmptyState } from '../ui';

export function NotFoundState({ what = 'page', backTo, backLabel }) {
  return (
    <EmptyState
      icon={SearchX}
      title={`We couldn’t find that ${what}`}
      description="It may have been removed, or the link might be out of date."
      action={backTo && <Button to={backTo}>{backLabel ?? 'Go back'}</Button>}
    />
  );
}
