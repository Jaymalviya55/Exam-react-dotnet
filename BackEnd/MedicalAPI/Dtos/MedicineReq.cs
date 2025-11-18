
using System.ComponentModel.DataAnnotations;


namespace MedicalAPI.Dtos
{
    public class MedicineReq
    {
        [Required]
        [StringLength(maximumLength: 1000)]
        public string Name { get; set; } = null!;

        [Required]
        [StringLength(maximumLength: 1000)]
        public string Brand { get; set; } = null!;

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Medicine Type ID is required.")]
        public int MedicineTypeId { get; set; }

        [Required]
        [Range(typeof(decimal), "0.01", "9999999.99", ErrorMessage = "Price must be a positive value, maximum 9,999,999.99.")]
        public decimal PricePerUnit { get; set; }

        [Required]
        [Range(0.0, 99.99, ErrorMessage = "Tax percentage must be between 0 and 99.99.")] // DECIMAL(5,2) constraint
        public decimal TaxPercentage { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock quantity cannot be negative.")]
        public int StockQuantity { get; set; }
    }
}