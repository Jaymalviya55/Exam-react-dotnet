
using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore; 

namespace MedicalAPI.Controllers
{
    [Route("api/customermedicinepurchaseitem")] 
    [ApiController]
    public class CustomerPurchaseItemController : ControllerBase
    {
        private readonly MedicalDbContext _context;
        public CustomerPurchaseItemController(MedicalDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
           
            var model = _context.CustomerMedicinePurchaseItem
                .Include(item => item.Medicine)
                .Include(item => item.CustomerMedicinePurchase)
                .Select(item => new 
                {
                    item.Id,
                    item.Quantity,
                    item.Price,
                    item.DiscountPercent,
                    item.TaxPercentage,
                    SaleId = item.CustomerMedicinePurchaseId,
                    MedicineName = item.Medicine.Name,
                    MedicineBrand = item.Medicine.Brand
                })
                .ToList();

            return Ok(model);
        }

        [HttpPost]
        public IActionResult AddItem([FromBody] CustomerMedicinePurchaseItemDto dto)
        {
            var purchase = _context.CustomerMedicinePurchase.FirstOrDefault(x => x.Id == dto.CustomerMedicinePurchaseId);

            if (purchase == null)
                return NotFound("Purchase record not found.");

            var medicine = _context.Medicine
                .FirstOrDefault(m => m.Id == dto.MedicineId);

            if (medicine == null)
                return NotFound("Medicine not found.");

            if (medicine.StockQuantity < dto.Quantity)
                return BadRequest($"Not enough stock. Available: {medicine.StockQuantity}");


            decimal pricePerUnit = medicine.PricePerUnit;
            decimal quantity = dto.Quantity;

            decimal totalPrice = pricePerUnit * quantity;

            decimal discount = totalPrice * 0.05m;  
            decimal finalPrice = totalPrice - discount;

            dto.Price = finalPrice;
            dto.DiscountPercent = 5;
            dto.TaxPercentage = medicine.TaxPercentage;

          
            medicine.StockQuantity -= dto.Quantity;
            _context.Medicine.Update(medicine);

           
            CustomerMedicinePurchaseItem item = new()
            {
                CustomerMedicinePurchaseId = dto.CustomerMedicinePurchaseId,
                MedicineId = dto.MedicineId,
                Quantity = dto.Quantity,
                Price = finalPrice,
                DiscountPercent = 5,
                TaxPercentage = medicine.TaxPercentage


            };

            _context.CustomerMedicinePurchaseItem.Add(item);
            _context.SaveChanges();

            return Ok("Item added with calculated price, discount, and stock updated.");
        }

        [HttpGet("{id}")]
  
        public IActionResult GetItemById(int id)
        {
            var model = _context.CustomerMedicinePurchaseItem
                .Include(item => item.Medicine)
                .Include(item => item.CustomerMedicinePurchase)
                .Select(item => new 
                {
                    item.Id,
                    item.Quantity,
                    item.Price,
                    item.DiscountPercent,
                    item.TaxPercentage,
                    SaleId = item.CustomerMedicinePurchaseId,
                    CustomerName = item.CustomerMedicinePurchase.CustomerName,
                    MedicineName = item.Medicine.Name,
                    MedicineBrand = item.Medicine.Brand
                })
                .FirstOrDefault(m => m.Id == id);

            if (model == null)
            {
                return NotFound("Purchase item not found");
            }
            return Ok(model);
        }
    }
}