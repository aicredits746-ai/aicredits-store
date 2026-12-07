"use client";

import { useState } from "react";
import { Pencil, Plus } from "lucide-react";
import { saveProvider } from "@/app/admin/actions";
import { ActionForm, Field, Submit, Toggle, inputCls } from "./ui";
import { Modal } from "./Modal";

export type ProviderRow = {
  id: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  color: string;
  sort: number;
  coming_soon: boolean;
  active: boolean;
};

export function ProviderEditor({ provider }: { provider?: ProviderRow }) {
  const [open, setOpen] = useState(false);
  const p = provider;
  return (
    <>
      {p ? (
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/70 hover:bg-white/5">
          <Pencil className="size-3.5" /> Edit
        </button>
      ) : (
        <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-lime px-4 py-2.5 text-sm font-semibold text-ink">
          <Plus className="size-4" /> New platform
        </button>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title={p ? `Edit ${p.short}` : "New platform"}>
        <ActionForm action={saveProvider} onSuccess={() => setOpen(false)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="ID" hint="Lowercase, e.g. aws">
              {p ? (
                <>
                  <input type="hidden" name="id" value={p.id} />
                  <input value={p.id} disabled className={`${inputCls} opacity-50`} />
                </>
              ) : (
                <input name="id" required pattern="[a-z0-9-]+" className={inputCls} />
              )}
            </Field>
            <Field label="Short name">
              <input name="short" defaultValue={p?.short} required className={inputCls} placeholder="AWS" />
            </Field>
          </div>
          <Field label="Full name">
            <input name="name" defaultValue={p?.name} required className={inputCls} placeholder="Amazon Web Services" />
          </Field>
          <Field label="Tagline">
            <input name="tagline" defaultValue={p?.tagline} className={inputCls} />
          </Field>
          <Field label="Card description">
            <textarea name="description" defaultValue={p?.description} rows={3} className={inputCls} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Brand colour">
              <input name="color" type="color" defaultValue={p?.color ?? "#c8ff4d"} className="h-10 w-full cursor-pointer rounded-lg border border-white/10 bg-ink" />
            </Field>
            <Field label="Sort order">
              <input name="sort" type="number" defaultValue={p?.sort ?? 0} className={inputCls} />
            </Field>
          </div>
          <div className="flex flex-wrap gap-6">
            <Toggle name="active" defaultChecked={p?.active ?? true} label="Visible on website" />
            <Toggle name="coming_soon" defaultChecked={p?.coming_soon ?? false} label="Coming soon" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2.5 text-sm text-white/60 hover:text-white">
              Cancel
            </button>
            <Submit>Save platform</Submit>
          </div>
        </ActionForm>
      </Modal>
    </>
  );
}
