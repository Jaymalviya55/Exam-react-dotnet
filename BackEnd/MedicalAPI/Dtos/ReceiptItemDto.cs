namespace MedicalAPI.Dtos
{
    public class ReceiptItemDto
    {
        public string MedicineName { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public int DiscountPercent { get; set; }
        public decimal TaxPercentage { get; set; }
    }
}
