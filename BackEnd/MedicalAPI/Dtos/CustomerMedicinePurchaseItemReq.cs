
using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
   
    public class CustomerMedicinePurchaseItemReq
    {

        
        public int CustomerMedicinePurchaseId { get; set; }
        
        public int MedicineId { get; set; }

        [Required]
        public int Quantity { get; set; }

      
        public int DiscountPercent { get; set; } = 0;
        public decimal Price { get; set; }
        public decimal TaxPercentage { get; set; }
    }
}
