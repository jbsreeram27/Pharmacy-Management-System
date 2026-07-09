export interface Supplier {
  id?: number;
  name: string;
  contactPerson?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export interface Medicine {
  id?: number;
  name: string;
  category?: string;
  manufacturer?: string;
  batchNumber?: string;
  price: number;
  quantity: number;
  expiryDate?: string; // YYYY-MM-DD
  supplier?: Supplier | null;
}

export interface SaleItem {
  id?: number;
  medicine?: Medicine;
  medicineName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Sale {
  id?: number;
  customerName?: string;
  saleDate: string;
  totalAmount: number;
  items: SaleItem[];
}

export interface SaleRequest {
  customerName?: string;
  items: { medicineId: number; quantity: number }[];
}

export interface DashboardStats {
  totalMedicines: number;
  lowStockCount: number;
  expiringSoonCount: number;
  totalSales: number;
  totalRevenue: number;
}
