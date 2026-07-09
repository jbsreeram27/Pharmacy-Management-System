"use client";

import { useEffect, useState } from "react";
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "@/lib/api";
import type { Supplier } from "@/lib/types";

const empty: Supplier = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
};

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [form, setForm] = useState<Supplier>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    getSuppliers().then(setSuppliers).catch((e) => setError(e.message));
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(empty);
    setEditingId(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (editingId) await updateSupplier(editingId, form);
      else await createSupplier(form);
      resetForm();
      load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const edit = (s: Supplier) => {
    setEditingId(s.id!);
    setForm(s);
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this supplier?")) return;
    try {
      await deleteSupplier(id);
      load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Suppliers</h1>
      <p className="text-slate-500 mb-6">Manage supplier directory</p>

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
          {editingId ? "Edit supplier" : "Add new supplier"}
        </div>
        <Input label="Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Input label="Contact Person" value={form.contactPerson ?? ""} onChange={(v) => setForm({ ...form, contactPerson: v })} />
        <Input label="Phone" value={form.phone ?? ""} onChange={(v) => setForm({ ...form, phone: v })} />
        <Input label="Email" value={form.email ?? ""} onChange={(v) => setForm({ ...form, email: v })} />
        <Input label="Address" value={form.address ?? ""} onChange={(v) => setForm({ ...form, address: v })} />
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
              <th className="p-3">Contact</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Email</th>
              <th className="p-3">Address</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3 font-medium">{s.name}</td>
                <td className="p-3">{s.contactPerson}</td>
                <td className="p-3">{s.phone}</td>
                <td className="p-3">{s.email}</td>
                <td className="p-3">{s.address}</td>
                <td className="p-3 text-right whitespace-nowrap">
                  <button onClick={() => edit(s)} className="text-indigo-600 hover:underline mr-3">
                    Edit
                  </button>
                  <button onClick={() => remove(s.id!)} className="text-rose-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {suppliers.length === 0 && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-slate-400">
                  No suppliers yet.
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
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-slate-600 mb-1">{label}</label>
      <input
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-lg px-3 py-2"
      />
    </div>
  );
}
