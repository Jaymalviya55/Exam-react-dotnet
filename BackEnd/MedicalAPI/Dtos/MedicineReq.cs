using System.ComponentModel.DataAnnotations;
using System.Data.SqlTypes;

namespace MedicalAPI.Dtos
{
    public class MedicineReq
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = null!;

        [Required]
        public string Brand { get; set; } = null!;
        public int MedicineTypeId { get; set; }

        public decimal PricePerUnit { get; set; }

        public decimal TaxPercentage { get; set; }

        public int StockQuantity { get; set; }


    }
}