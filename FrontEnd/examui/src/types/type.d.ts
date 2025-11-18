declare namespace Global {
  interface MedicineType {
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
    price: number;
    discountPercent: number;
    taxPercentage: number;
    saleId: number;
    medicineName: string;
    medicineBrand: string;
  }
  interface CustomerPurchaseForm {
    customerMedicinePurchaseId: number;
    medicineId: number;
    quantity: number;
  }
}
