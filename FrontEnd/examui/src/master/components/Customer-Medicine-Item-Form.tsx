import { useForm } from "react-hook-form";
import Card from "../../shared/common/components/Card";

interface FormProps {
  onFormSubmit: (data: Global.CustomerPurchaseForm) => void;
  buttonCaption: string;
  fetchData?: () => Promise<Global.CustomerPurchaseForm>;
}

export default function CustomerPurchaseForm(props: FormProps) {
  const { register, handleSubmit } = useForm<Global.CustomerPurchaseForm>({
    defaultValues: props.fetchData,
  });
  return (
    <Card title="Buy Medicines">
      <form className="Addform" onSubmit={handleSubmit(props.onFormSubmit)}>
        <input
          type="text"
          placeholder="Purchase Id"
          {...register("customerMedicinePurchaseId")}
        />
        <input
          type="text"
          placeholder="Medicine Id"
          {...register("medicineId")}
        />
        <input type="text" placeholder="Quantity" {...register("quantity")} />

        <button type="submit">{props.buttonCaption}</button>
      </form>
    </Card>
  );
}
