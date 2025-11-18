namespace MedicalAPI.Modals
{
    public class CustomerMedicinePurchase
    {
        public int Id { get; set; }

        public string CustomerName { get; set; } = null!;

        public DateTime SellingDate { get; set; }

        public decimal GrandTotal { get; set; }

        public ICollection<CustomerMedicinePurchaseItem> CustomerMedicinePurchaseItem { get; set; } = new List<CustomerMedicinePurchaseItem>();


    }
}
