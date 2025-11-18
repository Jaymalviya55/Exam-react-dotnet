import { get } from "../../shared/common/api";

const EMPTY: Global.MedicineForm = {
  name: "",
  brand: "",
  pricePerUnit: 0,
  taxPercentage: 0,
  stockQuantity: 0,
  medicineTypeId: 0,
  medicineTypeName: "",
};
export async function fetchMedicDetails(id?: string) {
  if (!id) {
    return EMPTY;
  }
  const result = await get<Global.MedicineForm>(`medicine/${id}`);
  return result ?? EMPTY;
}
