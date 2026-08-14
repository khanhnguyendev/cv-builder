import { supabaseServer } from '@/lib/supabase/server';
import { PrintClient } from './print-client';

export const dynamic = 'force-dynamic';

export default async function PrintPage({ params }: { params: { id: string } }) {
  // auth is enforced by middleware; this just renders
  await supabaseServer()?.auth.getUser();
  return <PrintClient cvId={params.id} />;
}
