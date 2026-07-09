"use client";

import { useEffect, useState } from "react";
import { getMedicines, getSales, createSale } from "@/lib/api";
import type { Medicine, Sale } from "@/lib/types";

interface CartLine {
  medicineId: number;
  name: string;
  unitPrice: number;
  quantity: number;
  stock: number;
}

export default function SalesPage() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [selectedId, setSelectedId] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    getMedicines().then(setMedicines).catch((e) => setError(e.message));
    getSales().then(setSales).catch(() => {});
  };

  useEffect(load, []);

  const addToCart = () => {
    setError(null);
    const med = medicines.find((m) => m.id === Number(selectedId));
    if (!med) return;
    if (qty <= 0) return;
    const existing = cart.find((c) => c.medicineId === med.id);
    const alreadyInCart = existing?.quantity ?? 0;
    if (alreadyInCart + qty > med.quantity) {
      setError(`Only ${med.quantity} of "${med.name}" in stock.`);
      return;
    }
    if (existing) {
      setCart(
        cart.map((c) =>
          c.medicineId === med.id ? { ...c, quantity: c.quantity + qty } : c
        )
      );
    } else {
      setCart([
        ...cart,
        {
          medicineId: med.id!,
          name: med.name,
          unitPrice: Number(med.price),
          quantity: qty,
          stock: med.quantity,
        },
      ]);
    }
    setSelectedId("");
    setQty(1);
  };

  const removeLine = (id: number) =>
    setCart(cart.filter((c) => c.medicineId !== id));

  const total = cart.reduce((sum, c) => sum + c.unitPrice * c.quantity, 0);

  const checkout = async () => {
    if (cart.length === 0) return;
    setError(null);
    try {
      await createSale({
        customerName: customerName || undefined,
        items: cart.map((c) => ({ medicineId: c.medicineId, quantity: c.quantity })),
      });
      setCart([]);
      setCustomerName("");
      load();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Sales / Billing</h1>
      <p className="text-slate-500 mb-6">Create a new sale and view history</p>

      {error && (
        <div className="mb-4 rounded-lg bg-rose-100 text-rose-700 px-4 py-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {/* New sale */}
        <div className="rounded-xl bg-white shadow-sm p-5">
          <h2 className="font-semibold mb-4">New Sale</h2>

          <label className="text-sm text-slate-600">Customer name</label>
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Walk-in customer"
            className="border rounded-lg px-3 py-2 w-full mb-4"
          />

          <div className="flex gap-2 mb-4">
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="border rounded-lg px-3 py-2 flex-1"
            >
              <option value="">Select medicine…</option>
              {medicines.map((m) => (
                <option key={m.id} value={m.id} disabled={m.quantity <= 0}>
                  {m.name} (₹{Number(m.price).toFixed(2)}) · stock {m.quantity}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border rounded-lg px-3 py-2 w-20"
            />
            <button
              onClick={addToCart}
              disabled={!selectedId}
              className="bg-indigo-600 text-white rounded-lg px-4 py-2 disabled:opacity-40"
            >
              Add
            </button>
          </div>

          <table className="w-full text-sm mb-4">
            <thead className="text-slate-500 text-left">
              <tr>
                <th className="py-1">Item</th>
                <th className="py-1">Qty</th>
                <th className="py-1">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((c) => (
                <tr key={c.medicineId} className="border-t">
                  <td className="py-2">{c.name}</td>
                  <td className="py-2">{c.quantity}</td>
                  <td className="py-2">₹{(c.unitPrice * c.quantity).toFixed(2)}</td>
                  <td className="py-2 text-right">
                    <button
                      onClick={() => removeLine(c.medicineId)}
                      className="text-rose-600 hover:underline"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
              {cart.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-4 text-center text-slate-400">
                    Cart is empty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="flex items-center justify-between border-t pt-4">
            <span className="text-lg font-bold">Total: ₹{total.toFixed(2)}</span>
            <button
              onClick={checkout}
              disabled={cart.length === 0}
              className="bg-emerald-600 text-white rounded-lg px-5 py-2 hover:bg-emerald-700 disabled:opacity-40"
            >
              Complete Sale
            </button>
          </div>
        </div>

        {/* Recent sales */}
        <div className="rounded-xl bg-white shadow-sm p-5">
          <h2 className="font-semibold mb-4">Recent Sales</h2>
          <div className="space-y-3 max-h-[28rem] overflow-y-auto">
            {sales.map((s) => (
              <div key={s.id} className="border rounded-lg p-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">
                    #{s.id} · {s.customerName || "Walk-in"}
                  </span>
                  <span className="text-emerald-600 font-semibold">
                    ₹{Number(s.totalAmount).toFixed(2)}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mb-2">
                  {new Date(s.saleDate).toLocaleString()}
                </div>
                <ul className="text-xs text-slate-600 list-disc ml-4">
                  {s.items.map((it) => (
                    <li key={it.id}>
                      {it.medicineName} × {it.quantity} = ₹
                      {Number(it.lineTotal).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {sales.length === 0 && (
              <p className="text-center text-slate-400 py-4">No sales yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
