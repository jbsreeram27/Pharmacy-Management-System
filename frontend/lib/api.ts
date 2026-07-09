import type {
  Medicine,
  Supplier,
  Sale,
  SaleRequest,
  DashboardStats,
} from "./types";

// Browser talks to the Spring Boot backend via its published port.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

// ---- Dashboard ----
export const getStats = () => request<DashboardStats>("/dashboard/stats");

// ---- Medicines ----
export const getMedicines = () => request<Medicine[]>("/medicines");
export const createMedicine = (m: Medicine) =>
  request<Medicine>("/medicines", { method: "POST", body: JSON.stringify(m) });
export const updateMedicine = (id: number, m: Medicine) =>
  request<Medicine>(`/medicines/${id}`, {
    method: "PUT",
    body: JSON.stringify(m),
  });
export const deleteMedicine = (id: number) =>
  request<void>(`/medicines/${id}`, { method: "DELETE" });

// ---- Suppliers ----
export const getSuppliers = () => request<Supplier[]>("/suppliers");
export const createSupplier = (s: Supplier) =>
  request<Supplier>("/suppliers", { method: "POST", body: JSON.stringify(s) });
export const updateSupplier = (id: number, s: Supplier) =>
  request<Supplier>(`/suppliers/${id}`, {
    method: "PUT",
    body: JSON.stringify(s),
  });
export const deleteSupplier = (id: number) =>
  request<void>(`/suppliers/${id}`, { method: "DELETE" });

// ---- Sales ----
export const getSales = () => request<Sale[]>("/sales");
export const createSale = (s: SaleRequest) =>
  request<Sale>("/sales", { method: "POST", body: JSON.stringify(s) });
