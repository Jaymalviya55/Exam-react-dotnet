namespace MedicalAPI.Modals
{
    public class CustomerMedicinePurchaseItem
    {
        public int Id { get; set; }

       public int CustomerMedicinePurchaseId {  get; set; }

       public int MedicineId {  get; set; }

        public int Quantity {  get; set; }

        public decimal Price { get; set; }

        public  int DiscountPercent {  get; set; }

        public decimal TaxPercentage { get; set; }
      
        public CustomerMedicinePurchase CustomerMedicinePurchase { get; set; } = null!;

     
        public Medicine Medicine { get; set; } = null!;

    }
}
