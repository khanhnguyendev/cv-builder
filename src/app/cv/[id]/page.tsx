import { EditorClient } from '@/components/editor/editor-client';

export const dynamic = 'force-dynamic';

export default function EditorPage({ params }: { params: { id: string } }) {
  return <EditorClient cvId={params.id} />;
}
