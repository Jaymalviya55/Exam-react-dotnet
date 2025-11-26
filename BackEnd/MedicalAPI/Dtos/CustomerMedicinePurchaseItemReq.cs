
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MedicalAPI.Dtos
{
   
    public class CustomerMedicinePurchaseItemReq
    {

        
        public int CustomerMedicinePurchaseId { get; set; }
        
        public int MedicineId { get; set; }

        [Required]
        public int Quantity { get; set; }

        public int DiscountPercent { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Price { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal TaxPercentage { get; set; }
    }
}
