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
        public int Id { get; set; }

        public string CustomerName { get; set; } = null!;

        public DateTime SellingDate { get; set; }

        public decimal GrandTotal { get; set; }


    }
}
