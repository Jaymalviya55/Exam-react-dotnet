using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MedicalAPI.Controllers
{
    [Route("api/customermedicine")]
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
            var model = _context.CustomerMedicinePurchase.ToList();
            return Ok(model);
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
            CustomerMedicinePurchase medicine = new();
            medicine.CustomerName = model.CustomerName;
            medicine.SellingDate = DateTime.Now;
            medicine.GrandTotal = model.GrandTotal;
           
            _context.CustomerMedicinePurchase.Add(medicine);
            _context.SaveChanges();

            CustomerMedicinePurchaseDto customerMedicinePurchaseDto = new(medicine.Id, medicine.CustomerName, medicine.SellingDate, medicine.GrandTotal);
            return Ok(customerMedicinePurchaseDto);
        }

    }
}
