using MedicalAPI.Modals;

namespace MedicalAPI.Dtos
{
    public class CustomerMedicinePurchaseItemDto
    {
        public CustomerMedicinePurchaseItemDto(int id, int customerMedicinePurchaseId, string customerName, int medicineId, string medicineName, int quantity,
            decimal price, int discountPercent, decimal taxPercentage)
        {
            Id = id;
            CustomerMedicinePurchaseId = customerMedicinePurchaseId;
            CustomerName = customerName;
            MedicineName = medicineName;
            MedicineId = medicineId;
            Quantity = quantity;
            Price = price;
            DiscountPercent = discountPercent;
            TaxPercentage = taxPercentage;

        }
        public int Id { get;}

        public int CustomerMedicinePurchaseId { get;}

        public string CustomerName { get; } 

        public int MedicineId { get;}
        public string MedicineName { get; }

        public int Quantity { get;}

        public decimal Price { get; }

        public int DiscountPercent { get;}

        public decimal TaxPercentage { get;}
       
    }
}

