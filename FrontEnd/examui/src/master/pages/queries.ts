import { useQuery } from "@tanstack/react-query";
import { get } from "../../shared/common/api";

const QUERY_KEY = ["Medicine"];

export function useMedicineTypeQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.Form[]>("medicinetype");
    },
  });
}
