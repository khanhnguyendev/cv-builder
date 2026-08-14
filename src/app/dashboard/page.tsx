import { supabaseServer } from '@/lib/supabase/server';
import { TopNav } from '@/components/ui/top-nav';
import { DashboardClient } from './dashboard-client';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const sb = supabaseServer();
  let userEmail: string | null = null;
  if (sb) {
    const { data } = await sb.auth.getUser();
    userEmail = data.user?.email ?? null;
  }
  return (
    <div className="min-h-screen">
      <TopNav userEmail={userEmail} />
      <main className="mx-auto max-w-6xl px-6 py-8">
        <DashboardClient />
      </main>
    </div>
  );
}
