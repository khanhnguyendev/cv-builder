import { supabaseServer } from '@/lib/supabase/server';
import { TopNav } from '@/components/ui/top-nav';
import { EditorClient } from '@/components/editor/editor-client';

export const dynamic = 'force-dynamic';

export default async function EditorPage({ params }: { params: { id: string } }) {
  const sb = supabaseServer();
  const userEmail = sb ? (await sb.auth.getUser()).data.user?.email ?? null : null;
  return (
    <div className="min-h-screen flex flex-col">
      <TopNav userEmail={userEmail} />
      <EditorClient cvId={params.id} />
    </div>
  );
}
