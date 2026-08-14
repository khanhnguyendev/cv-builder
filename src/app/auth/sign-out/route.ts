import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

export async function POST(request: Request) {
  const sb = supabaseServer();
  if (sb) await sb.auth.signOut();
  return NextResponse.redirect(new URL('/', request.url), { status: 303 });
}
