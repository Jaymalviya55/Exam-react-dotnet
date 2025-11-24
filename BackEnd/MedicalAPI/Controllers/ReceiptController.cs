using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MedicalAPI.Controllers
{
    [Route("api/receipt")]
    [ApiController]
    public class ReceiptController(MedicalDbContext context) : Controller
    {
        private readonly MedicalDbContext _context = context ?? throw new ArgumentNullException(nameof(context));

        [HttpGet("{id}")]
        public IActionResult GetReceiptById(int id)
        {
            var purchase = _context.CustomerMedicinePurchase.FirstOrDefault(p => p.Id == id);
            if (purchase == null)
            {
                return NotFound();
            }
            var items = _context.CustomerMedicinePurchaseItem.Where(i => i.CustomerMedicinePurchaseId == id).ToList();

            var receiptItems = items.Select(i => new ReceiptItemDto
            {
                MedicineName = _context.Medicine
                    .Where(m => m.Id == i.MedicineId)
                    .Select(m => m.Name)
                    .FirstOrDefault() ?? string.Empty,
                Quantity = i.Quantity,
                Price = i.Price,
                TaxPercentage = i.TaxPercentage,
                DiscountPercent = i.DiscountPercent
            }).ToList();

            var receiptDto = new ReceiptDto
            {
                CustomerName = purchase.CustomerName,
                SellingDate = purchase.SellingDate,
                GrandTotal = purchase.GrandTotal,
                Items = receiptItems
            };
            return Ok(receiptDto);
        }
    }
}
