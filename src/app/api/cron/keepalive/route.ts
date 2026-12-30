import { createAdminClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Ping harian dari Vercel Cron supaya project Supabase (paket gratis) tidak di-pause
 * karena tidak ada aktivitas. Menjalankan satu query ringan ke database.
 * Jika env CRON_SECRET di-set, Vercel mengirim "Authorization: Bearer <CRON_SECRET>".
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const { error } = await createAdminClient().from('document_types').select('slug').limit(1);
  if (error) {
    console.error('keepalive', error);
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, at: new Date().toISOString() });
}
