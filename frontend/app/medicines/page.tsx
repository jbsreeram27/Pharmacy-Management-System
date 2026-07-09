"use client";

import { useEffect, useState } from "react";
import {
  getMedicines,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  getSuppliers,
} from "@/lib/api";
import type { Medicine, Supplier } from "@/lib/types";

const empty: Medicine = {
  name: "",
  category: "",
  manufacturer: "",
  batchNumber: "",
  price: 0,
  quantity: 0,
  expiryDate: "",
  supplier: null,
};

export default function MedicinesPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [form, setForm] = useState<Medicine>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    getMedicines().then(setMedicines).catch((e) => setError(e.message));
    getSuppliers().then(setSuppliers).catch(() => {});
  };

  useEffect(load, []);

  const resetForm = () => {
    setForm(empty);
    setEditingId(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const payload: Medicine = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
      expiryDate: form.expiryDate || undefined,
      supplier:
        form.supplier && form.supplier.id
          ? ({ id: form.supplier.id } as Supplier)
          : null,
    };
    try {
      if (editingId) await updateMedicine(editingId, payload);
      else await createMedicine(payload);
      resetForm();
      load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const edit = (m: Medicine) => {
    setEditingId(m.id!);
    setForm({ ...m, expiryDate: m.expiryDate ?? "" });
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this medicine?")) return;
    try {
      await deleteMedicine(id);
      load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Medicines</h1>
      <p className="text-slate-500 mb-6">Manage inventory</p>

      {error && (
        <div className="mb-4 rounded-lg bg-rose-100 text-rose-700 px-4 py-3">
          {error}
        </div>
      )}

      <form
        onSubmit={submit}
        className="rounded-xl bg-white shadow-sm p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="md:col-span-3 font-semibold">
          {editingId ? "Edit medicine" : "Add new medicine"}
        </div>
        <Input label="Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Input label="Category" value={form.category ?? ""} onChange={(v) => setForm({ ...form, category: v })} />
        <Input label="Manufacturer" value={form.manufacturer ?? ""} onChange={(v) => setForm({ ...form, manufacturer: v })} />
        <Input label="Batch No." value={form.batchNumber ?? ""} onChange={(v) => setForm({ ...form, batchNumber: v })} />
        <Input label="Price (₹)" type="number" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) })} />
        <Input label="Quantity" type="number" value={String(form.quantity)} onChange={(v) => setForm({ ...form, quantity: Number(v) })} />
        <Input label="Expiry Date" type="date" value={form.expiryDate ?? ""} onChange={(v) => setForm({ ...form, expiryDate: v })} />
        <div className="flex flex-col">
          <label className="text-sm text-slate-600 mb-1">Supplier</label>
          <select
            className="border rounded-lg px-3 py-2"
            value={form.supplier?.id ?? ""}
            onChange={(e) =>
              setForm({
                ...form,
                supplier: e.target.value
                  ? ({ id: Number(e.target.value) } as Supplier)
                  : null,
              })
            }
          >
            <option value="">— none —</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button className="bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700">
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} className="border rounded-lg px-4 py-2">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="rounded-xl bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Manufacturer</th>
              <th className="p-3">Batch</th>
              <th className="p-3">Price</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Expiry</th>
              <th className="p-3">Supplier</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-3 font-medium">{m.name}</td>
                <td className="p-3">{m.category}</td>
                <td className="p-3">{m.manufacturer}</td>
                <td className="p-3">{m.batchNumber}</td>
                <td className="p-3">₹{Number(m.price).toFixed(2)}</td>
                <td className="p-3">
                  <span className={m.quantity <= 10 ? "text-rose-600 font-semibold" : ""}>
                    {m.quantity}
                  </span>
                </td>
                <td className="p-3">{m.expiryDate ?? "—"}</td>
                <td className="p-3">{m.supplier?.name ?? "—"}</td>
                <td className="p-3 text-right whitespace-nowrap">
                  <button onClick={() => edit(m)} className="text-indigo-600 hover:underline mr-3">
                    Edit
                  </button>
                  <button onClick={() => remove(m.id!)} className="text-rose-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {medicines.length === 0 && (
              <tr>
                <td colSpan={9} className="p-6 text-center text-slate-400">
                  No medicines yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-slate-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        step={type === "number" ? "any" : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-lg px-3 py-2"
      />
    </div>
  );
}
