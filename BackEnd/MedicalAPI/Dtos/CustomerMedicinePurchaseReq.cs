using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
    public class CustomerMedicinePurchaseReq
    {
        public int Id { get; set; }
        public DateTime SellingDate { get; set; }

        [Required]
        public string CustomerName { get; set; } = null!;

        public decimal GrandTotal { get; set; }
    }
}
