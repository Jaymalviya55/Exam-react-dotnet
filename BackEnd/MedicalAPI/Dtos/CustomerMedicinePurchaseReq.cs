
using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
  
    public class CustomerMedicinePurchaseReq
    {
        [Required]
        [StringLength(maximumLength: 1000)] 
        public string CustomerName { get; set; } = null!;
        

        [Required(ErrorMessage = "At least one item must be included in the sale.")]
        [MinLength(1, ErrorMessage = "At least one item must be included in the sale.")]
        public List<CustomerMedicinePurchaseItemReq> Items { get; set; } = new List<CustomerMedicinePurchaseItemReq>();

        public decimal GrandTotal { get; set; }

    }
}