using System.Data.SqlTypes;

namespace MedicalAPI.Dtos
{
    public class MedicineDto
    {
        public MedicineDto ( int id, string name, string brand, decimal pricePerUnit, decimal taxPercentage, int stockQuantity, int medicineTypeId)
        {
            Id = id;
            Name = name;
            Brand = brand;
            PricePerUnit = pricePerUnit;
            TaxPercentage = taxPercentage;
            StockQuantity = stockQuantity;
            MedicineTypeId = medicineTypeId;
        }

        public int Id { get; set; } 

        public string Name { get; set; } 

        public int MedicineTypeId { get; set; } 

        public string Brand { get; set; } 

        public decimal PricePerUnit { get; set; } 

        public decimal TaxPercentage { get; set; }

        public int StockQuantity { get; set; } 
    }
}
