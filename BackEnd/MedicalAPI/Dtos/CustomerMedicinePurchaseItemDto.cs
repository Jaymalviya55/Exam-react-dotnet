namespace MedicalAPI.Dtos
{
    public class CustomerMedicinePurchaseItemDto
    {
        public CustomerMedicinePurchaseItemDto(int id, int customerMedicinePurchaseId, int medicineId, int quantity,
            decimal price, int discountPercent, decimal taxPercentage)
        {
            Id = id;
            CustomerMedicinePurchaseId = customerMedicinePurchaseId;
            MedicineId = medicineId;
            Quantity = quantity;
            Price = price;
            DiscountPercent = discountPercent;
            TaxPercentage = taxPercentage;

        }
        public int Id { get; set; }

        public int CustomerMedicinePurchaseId { get; set; }

        public int MedicineId { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }

        public int DiscountPercent { get; set; }

        public decimal TaxPercentage { get; set; }
       
    }
}
