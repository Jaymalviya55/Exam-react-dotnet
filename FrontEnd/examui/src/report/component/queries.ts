import { get } from "../../shared/common/api";

export function useReceipt() {
  async function getReceiptById(id: number) {
    return await get<Global.Receipt>(`receipt/${id}`);
  }

  return {
    getReceiptById,
  };
}
