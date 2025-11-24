
using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
  
    public class CustomerMedicinePurchaseReq
    {
        [Required]
        [StringLength(maximumLength: 1000)] 
        public string CustomerName { get; set; } = string.Empty;
        public DateTime SellingDate { get; set; }
        public decimal GrandTotal { get; set; }

    }
}