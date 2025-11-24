declare namespace Global {
  interface MedicineTypeForm {
    name: string;
  }
  interface MedicineType {
    id: number;
    name: string;
  }

  interface Medicines {
    id: number;
    name: string;
    brand: string;
    pricePerUnit: number;
    taxPercentage: number;
    stockQuantity: number;
    medicineTypeId: number;
    medicineTypeName: string;
  }
  interface MedicineForm {
    name: string;
    brand: string;
    pricePerUnit: number;
    taxPercentage: number;
    stockQuantity: number;
    medicineTypeId: number;
    medicineTypeName: string;
  }

  interface CustomerPurchaseList {
    id: number;
    quantity: number;
    customerName: string;
    price: number;
    discountPercent: number;
    taxPercentage: number;
    medicineName: string;
  }

  interface CustomerPurchaseForm {
    customerMedicinePurchaseId: number;
    medicineId: number;
    quantity: number;
  }

  interface CustomerMedicinePurchase {
    id: number;
    customerName: string;
    sellingDate: Date;
    grandTotal: number;
  }
  interface CustomerMedicinePurchaseForm {
    customerName: string;
    sellingDate: Date;
    grandTotal: number;
  }
  interface Receiptitems {
    medicineId: number;
    medicineName: string;
    quantity: number;
    price: number;
    discountPercent: number;
    taxPercentage: number;
  }

  interface Receipt {
    id: number;
    customerName: string;
    sellingDate: string;
    items: Receiptitems[];
    grandTotal: number;
  }
}
