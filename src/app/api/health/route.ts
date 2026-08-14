import { NextResponse } from 'next/server';
import { HAS_SUPABASE } from '@/lib/supabase/env';

export async function GET() {
  return NextResponse.json({ ok: true, mode: HAS_SUPABASE ? 'supabase' : 'demo' });
}
