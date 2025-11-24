namespace MedicalAPI.Dtos
{
    public class ReceiptDto
    {
     
            public string CustomerName { get; set; } = string.Empty;
            public DateTime SellingDate { get; set; }
            public decimal GrandTotal { get; set; }
            public List<ReceiptItemDto> Items { get; set; } = new();
        

    }
}
