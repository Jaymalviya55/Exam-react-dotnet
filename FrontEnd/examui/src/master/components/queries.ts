import { useQuery } from "@tanstack/react-query";
import { get } from "../../shared/common/api";

const QUERY_KEY = ["Medicine"];

export function useMedicineTypeQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.MedicineType[]>("medicinetype");
    },
  });
}

export function useMedicineListQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.Medicines[]>("medicine");
    },
  });
}
export function useCustomerPurchaseListQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.CustomerPurchaseList[]>("customermedicinepurchaseitem");
    },
  });
}

export function useLowStockQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.Medicines[]>("medicine/low-stock");
    },
  });
}
export function useCustomerMedicinePurchaseQuery() {
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: () => {
      return get<Global.CustomerMedicinePurchase[]>("customermedicinepurchase");
    },
  });
}
// export function useMedicineMutationQuery() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (Id: number) => {
//       return del(`/medicine/${Id}`);
//     },
//     onSuccess: (_, Id) => {
//       const data = queryClient.getQueryData<Global.Medicines[]>(QUERY_KEY);
//       if (!data) {
//         return;
//       }
//       const result = data.filter((e) => e.id !== Id);
//       queryClient.setQueryData(QUERY_KEY, result);
//     },
//   });
// }
