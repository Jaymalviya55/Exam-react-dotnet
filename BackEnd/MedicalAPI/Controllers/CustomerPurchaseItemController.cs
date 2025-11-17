using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MedicalAPI.Controllers
{
    [Route("api/customermedicinepurchase")]
    [ApiController]
    public class CustomerPurchaseItemController : ControllerBase
    {
        private readonly MedicalDbContext _context;
        public CustomerPurchaseItemController(MedicalDbContext context)
        {
            _context = context;
        }

        [HttpGet]

        public IActionResult Get()
        {
            var model = _context.CustomerMedicinePurchaseItem.ToList();
            return Ok(model);
        }
        [HttpGet("{id}")]
        public IActionResult GetGroupById(int id)
        {
            var model = _context.CustomerMedicinePurchaseItem .FirstOrDefault(m => m.Id == id);
            if (model == null)
            {
                return NotFound("Not found");
            }
            return Ok(model);
        }

        [HttpPost]

        public IActionResult Create([FromBody] CustomerMedicinePurchaseItemReq model)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            CustomerMedicinePurchaseItem medicine = new();
            medicine.CustomerMedicinesPurchaseId = model.CustomerMedicinesPurchaseId;
            medicine.MedicineId = model.MedicineId;
            medicine.Quantity = model.Quantity;
            medicine.Price = model.Price;
            medicine.DiscountPercent = model.DiscountPercent;
            medicine.TaxPercentage = model.TaxPercentage;

            _context.CustomerMedicinePurchaseItem.Add(medicine);
            _context.SaveChanges();

            CustomerMedicinePurchaseItemDto customerMedicinePurchaseDto = new(medicine.Id, medicine.CustomerMedicinesPurchaseId, medicine.MedicineId,
                medicine.Quantity, medicine.Price, medicine.DiscountPercent, medicine.TaxPercentage);
            return Ok(customerMedicinePurchaseDto);
        }
    }
}
