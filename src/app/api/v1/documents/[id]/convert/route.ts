import { authorize } from '@/lib/auth';
import { handleError, ok } from '@/lib/api';
import { convertQuotationToInvoice, summarize } from '@/lib/documents';

type Ctx = { params: Promise<{ id: string }> };

/** Jadikan quotation sebagai invoice baru. */
export async function POST(req: Request, { params }: Ctx) {
  try {
    const { db, caller } = await authorize(req);
    const r = await convertQuotationToInvoice(db, decodeURIComponent((await params).id), caller === 'agent' ? 'agent' : 'web');
    return ok({ quotation: summarize(r.quotation), invoice: { ...summarize(r.invoice), data: r.invoice.data } }, 201);
  } catch (e) {
    return handleError(e);
  }
}
