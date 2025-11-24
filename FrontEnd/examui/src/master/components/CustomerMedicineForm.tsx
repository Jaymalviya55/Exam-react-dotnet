import { useForm } from "react-hook-form";
import Card from "../../shared/common/components/Card";

interface FormProps {
  onFormSubmit: (data: Global.CustomerMedicinePurchaseForm) => void;
  buttonCaption: string;
  fetchData?: () => Promise<Global.CustomerMedicinePurchaseForm>;
}

export default function CustomerPurchaseForm(props: FormProps) {
  const { register, handleSubmit } =
    useForm<Global.CustomerMedicinePurchaseForm>({
      defaultValues: props.fetchData,
    });
  return (
    <Card title="Add Customer">
      <form className="Addform" onSubmit={handleSubmit(props.onFormSubmit)}>
        <input
          type="text"
          placeholder="Customer Name"
          {...register("customerName")}
        />
        <input
          type="datetime-local"
          placeholder="Selling Date"
          {...register("sellingDate")}
        />
        <input
          type="text"
          placeholder="Grand Total"
          {...register("grandTotal")}
        />

        <button type="submit">{props.buttonCaption}</button>
      </form>
    </Card>
  );
}
