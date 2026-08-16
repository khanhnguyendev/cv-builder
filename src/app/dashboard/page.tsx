import { supabaseServer } from '@/lib/supabase/server';
import { DashboardClient } from './dashboard-client';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const sb = supabaseServer();
  let userEmail: string | null = null;
  if (sb) {
    const { data } = await sb.auth.getUser();
    userEmail = data.user?.email ?? null;
  }
  return <DashboardClient userEmail={userEmail} />;
}
