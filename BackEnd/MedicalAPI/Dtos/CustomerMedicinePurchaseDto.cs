using MedicalAPI.Modals;

namespace MedicalAPI.Dtos
{
    public class CustomerMedicinePurchaseDto
    {
        public CustomerMedicinePurchaseDto(int id, string customerName, DateTime sellingDate, decimal grandTotal)
        {
            Id = id;
            CustomerName = customerName;
            SellingDate = sellingDate;
            GrandTotal = grandTotal;
          
        }
        public int Id { get; }

        public string CustomerName { get; } = null!;

        public DateTime SellingDate { get; }

        public decimal GrandTotal { get; }


    }
}
