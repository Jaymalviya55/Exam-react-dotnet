import { useNavigate } from "react-router-dom";
import { post } from "../../../shared/common/api";
import CustomerPurchaseForm from "../../components/Customer-Medicine-Item-Form";
import "../../components/Form.css";
export default function CustomerPurchaseItem() {
  const navigate = useNavigate();

  async function handleSubmit(data: Global.CustomerPurchaseForm) {
    const response = await post("customermedicinepurchaseitem", data);
    if (response) {
      alert("Purchased succesfully");
      navigate("/master/medicines-list");
    }
  }

  return (
    <>
      <CustomerPurchaseForm buttonCaption="Buy" onFormSubmit={handleSubmit} />
    </>
  );
}
