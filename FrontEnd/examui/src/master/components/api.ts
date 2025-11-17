import { get } from "../../shared/common/api";

const EMPTY: Global.Form = {
  name: "",
};
export async function fetchMedicDetails(Id?: string) {
  if (!Id) {
    return EMPTY;
  }
  const result = await get<Global.Form>(`employee/department/${Id}`);
  return result ?? EMPTY;
}
