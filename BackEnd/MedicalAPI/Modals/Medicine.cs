using System.ComponentModel.DataAnnotations;
using System.Data.SqlTypes;

namespace MedicalAPI.Modals
{
    public class Medicine
    {
        [Key]
        public int Id { get; set; }

        public string Name { get; set; } = null!;

        public int MedicineTypeId {  get; set; }

        public string Brand { get; set; } = null!;

        public decimal PricePerUnit { get; set; }

        public decimal TaxPercentage {  get; set; } 

        public int StockQuantity { get; set; }
        public MedicineType MedicineType { get; set; }
    }
}
