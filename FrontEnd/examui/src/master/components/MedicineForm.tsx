import { useForm } from "react-hook-form";
import Card from "../../shared/common/components/Card";

interface FormProps {
  onFormSubmit: (data: Global.MedicineForm) => void;
  buttonCaption: string;
  fetchData?: () => Promise<Global.MedicineForm>;
}

export default function MedicineForm(props: FormProps) {
  const { register, handleSubmit } = useForm<Global.MedicineForm>({
    defaultValues: props.fetchData,
  });
  return (
    <Card title="Update Medicines">
      <form onSubmit={handleSubmit(props.onFormSubmit)}>
        <input type="text" placeholder="Name" {...register("name")} />
        <input
          type="text"
          placeholder="Medicine Type"
          {...register("medicineTypeId")}
        />
        <input type="text" placeholder="Brand" {...register("brand")} />
        <input
          type="text"
          placeholder="Price Per Unit"
          {...register("pricePerUnit")}
        />
        <input
          type="text"
          placeholder="Stock Available"
          {...register("stockQuantity")}
        />
        <input
          type="text"
          placeholder="GST & Charges"
          {...register("taxPercentage")}
        />
        <button type="submit">{props.buttonCaption}</button>
      </form>
    </Card>
  );
}
