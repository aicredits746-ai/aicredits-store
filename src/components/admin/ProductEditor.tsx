"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { saveProduct } from "@/app/admin/actions";
import { ActionForm, Field, Submit, Toggle, inputCls } from "./ui";
import { Modal } from "./Modal";

export type ProductRow = {
  id: string;
  provider_id: string;
  title: string;
  credit_label: string;
  slug: string;
  description: string;
  price: number;
  compare_at: number | null;
  validity: string;
  badge: string | null;
  sort: number;
  active: boolean;
  coming_soon: boolean;
};

export function ProductEditor({ product, providers }: { product?: ProductRow; providers: { id: string; name: string }[] }) {
  const [open, setOpen] = useState(false);
  const p = product;

  return (
    <>
      {p ? (
        <button onClick={() => setOpen(true)} className="grid size-8 place-items-center rounded-lg text-white/50 hover:bg-white/5 hover:text-white" aria-label="Edit">
          <Pencil className="size-3.5" />
        </button>
      ) : (
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-lime px-4 py-2.5 text-sm font-semibold text-ink">
          <Plus className="size-4" /> New product
        </button>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={p ? "Edit product" : "New product"}>
        <ActionForm action={saveProduct} onSuccess={() => setOpen(false)} className="space-y-4">
          {p && <input type="hidden" name="id" value={p.id} />}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Platform">
              <select name="provider_id" defaultValue={p?.provider_id ?? providers[0]?.id} className={inputCls} required>
                {providers.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Credit amount" hint="Shown big on the card, e.g. $1,000">
              <input name="credit_label" defaultValue={p?.credit_label} placeholder="$1,000" className={inputCls} required />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title">
              <input name="title" defaultValue={p?.title} placeholder="AWS Credit Account" className={inputCls} required />
            </Field>
            <Field label="URL slug" hint="Leave blank to auto-generate, e.g. 25k-credits">
              <input name="slug" defaultValue={p?.slug} placeholder="auto" className={inputCls} />
            </Field>
          </div>
          <Field label="Description (optional)">
            <textarea name="description" defaultValue={p?.description} rows={2} className={inputCls} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (USD)" hint="Optional if coming soon">
              <input name="price" type="number" step="0.01" min="0" defaultValue={p?.price} className={inputCls} />
            </Field>
            <Field label="Compare-at price" hint="Crossed-out price">
              <input name="compare_at" type="number" step="0.01" min="0" defaultValue={p?.compare_at ?? ""} className={inputCls} />
            </Field>
            <Field label="Validity">
              <input name="validity" defaultValue={p?.validity} placeholder="12 months" className={inputCls} />
            </Field>
            <Field label="Badge">
              <input name="badge" defaultValue={p?.badge ?? ""} placeholder="Best seller" className={inputCls} />
            </Field>
            <Field label="Sort order">
              <input name="sort" type="number" defaultValue={p?.sort ?? 0} className={inputCls} />
            </Field>
          </div>
          <div className="flex flex-wrap gap-6">
            <Toggle name="active" defaultChecked={p?.active ?? true} label="Visible on website" />
            <Toggle name="coming_soon" defaultChecked={p?.coming_soon ?? false} label="Coming soon (shows Notify me)" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2.5 text-sm text-white/60 hover:text-white">
              Cancel
            </button>
            <Submit>{p ? "Save changes" : "Create product"}</Submit>
          </div>
        </ActionForm>
      </Modal>
    </>
  );
}
