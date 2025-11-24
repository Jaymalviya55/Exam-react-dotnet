import { useForm } from "react-hook-form";
import Card from "../../shared/common/components/Card";
import { useEffect, useState } from "react";
import { get } from "../../shared/common/api";

interface FormProps {
  onFormSubmit: (data: Global.MedicineForm) => void;
  buttonCaption: string;
  fetchData?: () => Promise<Global.MedicineForm>;
}

export default function MedicineForm(props: FormProps) {
  const { register, handleSubmit } = useForm<Global.MedicineForm>({
    defaultValues: props.fetchData,
  });

  const [medicineType, setMedicineType] = useState<Global.MedicineType[]>([]);

  useEffect(() => {
    get<Global.MedicineType[]>("medicinetype").then((data) =>
      setMedicineType(data ?? [])
    );
  }, []);

  return (
    <Card title="Update Medicines">
      <form className="Addform" onSubmit={handleSubmit(props.onFormSubmit)}>
        <input type="text" placeholder="Name" {...register("name")} />
        <div
          style={{ color: "white", display: "flex", flexDirection: "column" }}
        >
          <label>Medicine Type</label>
          <select style={{ padding: 10 }} {...register("medicineTypeId")}>
            <option>Select...</option>
            {medicineType.map(({ id, name }) => {
              return (
                <option key={id} value={id}>
                  {name}
                </option>
              );
            })}
          </select>
        </div>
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
