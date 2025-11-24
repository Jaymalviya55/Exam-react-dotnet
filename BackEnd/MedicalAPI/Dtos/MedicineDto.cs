using System.Data.SqlTypes;

namespace MedicalAPI.Dtos
{
    //    public class MedicineDto(int id, string name, string brand, decimal pricePerUnit, decimal taxPercentage,
    //            int stockQuantity, int medicineTypeId, string medicineTypeName)
    //    {

    //        //{
    //        //    Id = id;
    //        //    Name = name;
    //        //    MedicineTypeId = medicineTypeId;
    //        //    MedicineTypeName = medicineTypeName;
    //        //    Brand = brand;
    //        //    PricePerUnit = pricePerUnit;
    //        //    TaxPercentage = taxPercentage;
    //        //    StockQuantity = stockQuantity;

    //        //}

    //        public int Id { get; } = id;

    //        public string Name { get; } = name;

    //        public int MedicineTypeId { get;} = medicineTypeId;

    //        public string MedicineTypeName { get;} = medicineTypeName;

    //        public string Brand { get; } = brand;

    //        public decimal PricePerUnit { get;  } = pricePerUnit;

    //        public decimal TaxPercentage { get; } = taxPercentage;

    //        public int StockQuantity { get; } = stockQuantity;
    //    }
    //}
    public sealed class MedicineDto(int id, string name, int medicineTypeId, string medicineName, string brand, decimal pricePerUnit, decimal taxPercentage, int stockQuantity)
    {
        public int Id { get; } = id;
        public string Name { get; } = name;
        public int MedicineTypeId { get; } = medicineTypeId;
        public string MedicineTypeName { get; } = medicineName;
        public string Brand { get; } = brand;
        public decimal PricePerUnit { get; } = pricePerUnit;
        public decimal TaxPercentage { get; } = taxPercentage;
        public int StockQuantity { get; } = stockQuantity;

    }
}