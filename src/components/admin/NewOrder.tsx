"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { createOrder } from "@/app/admin/actions";
import { ActionForm, Field, Submit, Toggle, inputCls } from "./ui";
import { Modal } from "./Modal";

export function NewOrder({ products }: { products: { id: string; label: string; price: number; stock: number }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-lime px-4 py-2.5 text-sm font-semibold text-ink">
        <Plus className="size-4" /> Manual order
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Record a manual order">
        <p className="-mt-2 mb-5 text-sm text-white/45">
          For crypto payments received directly (e.g. on Telegram). Once the payment gateway is connected, orders will be created automatically.
        </p>
        <ActionForm action={createOrder} onSuccess={() => setOpen(false)} resetOnSuccess className="space-y-4">
          <Field label="Customer email">
            <input name="email" type="email" required className={inputCls} placeholder="customer@mail.com" />
          </Field>
          <Field label="Product">
            <select name="product_id" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Choose…
              </option>
              {products.map((p) => (
                <option key={p.id} value={p.id} disabled={p.stock === 0}>
                  {p.label} — ${p.price} ({p.stock} in stock)
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Amount paid (USD)" hint="Blank = product price">
              <input name="amount_usd" type="number" step="0.01" min="0" className={inputCls} />
            </Field>
            <Field label="Network">
              <select name="crypto_currency" className={inputCls} defaultValue="USDT (TRC20)">
                {["USDT (TRC20)", "USDT (BEP20)", "USDT (ERC20)", "Other"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Transaction hash (optional)">
            <input name="tx_hash" className={`${inputCls} font-mono text-xs`} />
          </Field>
          <Field label="Notes (optional)">
            <input name="notes" className={inputCls} />
          </Field>
          <Toggle name="deliver" defaultChecked label="Deliver an item from stock now" />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-4 py-2.5 text-sm text-white/60 hover:text-white">
              Cancel
            </button>
            <Submit>Create order</Submit>
          </div>
        </ActionForm>
      </Modal>
    </>
  );
}
