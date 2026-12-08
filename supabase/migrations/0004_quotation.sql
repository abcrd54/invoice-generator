-- Quotation (penawaran harga): memakai layout invoice, judul "QUOTATION",
-- "Berlaku Hingga" menggantikan "Jatuh Tempo". Bisa dijadikan invoice lewat
-- tombol "Jadikan Invoice" / tool MCP convert_quotation_to_invoice.
-- Opsional: jenis ini juga bisa dibuat lewat tool MCP upsert_document_type (layout "invoice").
insert into public.document_types (slug, name, description, number_prefix, layout, has_items, statuses, defaults, example)
values (
  'quotation',
  'Quotation',
  'Penawaran harga ke customer. Data sama seperti invoice; "Berlaku Hingga" = batas berlaku penawaran. Setelah disetujui, jadikan invoice.',
  'POLY/QUO',
  'invoice',
  true,
  '[{"value":"DRAFT","label":"Draft"},{"value":"SENT","label":"Terkirim"},{"value":"ACCEPTED","label":"Disetujui"},{"value":"REJECTED","label":"Ditolak"}]'::jsonb,
  '{"dueInDays": 14}'::jsonb,
  E'Quotation untuk Hotel ABC (0812-xxxx, Uluwatu, Bali).\nItem: Noa Sun Lounger Natural Sand 24 x 2.445.000.\nOngkir 5.000.000, tanpa PPN. Berlaku 14 hari.'
)
on conflict (slug) do nothing;
