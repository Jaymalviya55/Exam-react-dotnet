
using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore; 

namespace MedicalAPI.Controllers
{
    [Route("api/customermedicinepurchase")]
    [ApiController]
    public class CustomerMedicineController : ControllerBase
    {
        private readonly MedicalDbContext _context;
        public CustomerMedicineController(MedicalDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetAll()
        {
           List<CustomerMedicinePurchaseDto> customerMedicinePurchaseDtos = _context.CustomerMedicinePurchase
                .Select(c=> new CustomerMedicinePurchaseDto
                (c.Id, c.CustomerName, c.SellingDate, c.GrandTotal))
                .ToList();
            return Ok(customerMedicinePurchaseDtos);
        }

        [HttpGet("{id}")]
        public IActionResult GetGroupById(int id)
        {
            var model = _context.CustomerMedicinePurchase.FirstOrDefault(m => m.Id == id);
            if (model == null)
            {
                return NotFound("Not found");
            }
            return Ok(model);
        }

        [HttpPost]
        public IActionResult Create([FromBody] CustomerMedicinePurchaseReq model)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            CustomerMedicinePurchase customerMedicinePurchase = new();
            customerMedicinePurchase.CustomerName = model.CustomerName;
            customerMedicinePurchase.SellingDate = DateTime.Now;
            customerMedicinePurchase.GrandTotal = model.GrandTotal;

            _context.CustomerMedicinePurchase.Add(customerMedicinePurchase);
            _context.SaveChanges();

            CustomerMedicinePurchaseDto customerMedicinePurchaseDto = new(
                customerMedicinePurchase.Id,
                customerMedicinePurchase.CustomerName,
                customerMedicinePurchase.SellingDate,
                customerMedicinePurchase.GrandTotal
            );
            return Ok(customerMedicinePurchaseDto);
        }
        [HttpDelete]
        public IActionResult Delete(int id)
        {
            var model = _context.CustomerMedicinePurchase.FirstOrDefault(m => m.Id == id);
            if (model == null)
            {
                return NotFound("Not found");
            }
            _context.CustomerMedicinePurchase.Remove(model);
            _context.SaveChanges();
            return Ok("Deleted successfully");
        }

        [HttpGet("filter")]
        public IActionResult GetByFilter(DateTime? date, int? month, int? year)
        {
            var query = _context.CustomerMedicinePurchase.AsQueryable();
            if (date.HasValue)
            {
                query = query.Where(p => p.SellingDate.Date == date.Value.Date);
            }
            if (month.HasValue)
            {
                query = query.Where(p => p.SellingDate.Month == month.Value);
            }
            if (year.HasValue)
            {
                query = query.Where(p => p.SellingDate.Year == year.Value);
            }
            var purchases = query
                .Select(p => new CustomerMedicinePurchaseDto
                (
                    p.Id,
                    p.CustomerName,
                    p.SellingDate,
                    p.GrandTotal
                ))
                .ToList();
            return Ok(purchases);
        }

    }
}