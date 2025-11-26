
using Azure.Core;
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
            var purchaseItem = (from pi in _context.CustomerMedicinePurchaseItem
                                join p in _context.CustomerMedicinePurchase
                                    on pi.CustomerMedicinePurchaseId equals p.Id
                                join m in _context.Medicine
                                    on pi.MedicineId equals m.Id

                                select new CustomerMedicinePurchaseItemDto(
                                    pi.Id,
                                    pi.CustomerMedicinePurchaseId,
                                    p.CustomerName,
                                    pi.MedicineId,
                                    m.Name,
                                    pi.Quantity,
                                    pi.Price,
                                    pi.DiscountPercent,
                                    pi.TaxPercentage
                                )).ToList();

            return Ok(purchaseItem);
        }

        [HttpPost]
        public IActionResult Create([FromBody] CustomerMedicinePurchaseItemReq request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            Medicine? medicine = _context.Medicine.Find(request.MedicineId);
            if (medicine == null)
            {
                return NotFound($"Medicine with ID {request.MedicineId} not found.");
            }
            if (medicine.StockQuantity < request.Quantity)
            {
                return BadRequest($"Insufficient stock for medicine ID {request.MedicineId}. Available: {medicine.StockQuantity}, Requested: {request.Quantity}");
            }

            CustomerMedicinePurchase? purchase = _context.CustomerMedicinePurchase.Find(request.CustomerMedicinePurchaseId);
            if (purchase == null)
            {
                return NotFound($"Purchase with ID {request.CustomerMedicinePurchaseId} not found.");
            }

            medicine.StockQuantity -= request.Quantity;
            _context.Medicine.Update(medicine);

            decimal pricePerUnit = medicine.PricePerUnit;
            decimal quantity = request.Quantity;

            decimal totalPrice = pricePerUnit * quantity;
            decimal discount = totalPrice * 0.05m;      // 5% discount

            // The crucial fix to prevent decimal overflow in the DB
            decimal finalPrice = Math.Round(totalPrice - discount, 4, MidpointRounding.AwayFromZero);

            request.Price = finalPrice;
            request.DiscountPercent = 5;
            request.TaxPercentage = medicine.TaxPercentage;

            CustomerMedicinePurchaseItem purchaseItem = new()
            {
                CustomerMedicinePurchaseId = request.CustomerMedicinePurchaseId,
                MedicineId = request.MedicineId,
                Quantity = request.Quantity,
                Price = finalPrice,
                DiscountPercent = request.DiscountPercent,
                TaxPercentage = request.TaxPercentage
            };
            _context.CustomerMedicinePurchaseItem.Add(purchaseItem);
            _context.SaveChanges();

            var total = _context.CustomerMedicinePurchaseItem
                .Where(i => i.CustomerMedicinePurchaseId == request.CustomerMedicinePurchaseId)
                .Sum(i => i.Price);

            purchase.GrandTotal = total;
            _context.CustomerMedicinePurchase.Update(purchase);
            _context.SaveChanges();

            return Ok(new CustomerMedicinePurchaseItemDto(purchaseItem.Id,
                purchase.Id,
                purchase.CustomerName,
                purchaseItem.MedicineId,
                medicine.Name,
                purchaseItem.Quantity,
                purchaseItem.Price,
                purchaseItem.DiscountPercent,
                medicine.TaxPercentage));
        }
    }
}
