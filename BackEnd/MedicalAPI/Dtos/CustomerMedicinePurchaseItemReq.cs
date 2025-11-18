
using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
   
    public class CustomerMedicinePurchaseItemReq
    {
       
        public int MedicineId { get; set; }

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1.")]
        public int Quantity { get; set; }

        [Range(0, 100, ErrorMessage = "Discount must be between 0 and 100.")]
        public int DiscountPercent { get; set; } = 0; 
    }
}