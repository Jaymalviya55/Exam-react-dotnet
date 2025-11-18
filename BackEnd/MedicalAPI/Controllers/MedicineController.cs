

using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MedicalAPI.Controllers
{
    [Route("api/medicine")]
    [ApiController]
    public sealed class MedicineController : ControllerBase
    {
        private readonly MedicalDbContext _context;

        public MedicineController(MedicalDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAll()
        {

            var model = _context.Medicine
                .Include(m => m.MedicineType)
                .Select(m => new
                {
                    m.Id,
                    m.Name,
                    m.Brand,
                    m.PricePerUnit,
                    m.TaxPercentage,
                    m.StockQuantity,
                    m.MedicineTypeId,
                    MedicineTypeName = m.MedicineType.Name
                })
                .ToList();
            return Ok(model);
        }
        [HttpGet("{id}")]
        public IActionResult GetGroupById(int id)
        {
            var model = _context.Medicine.FirstOrDefault(m => m.Id == id);
            if (model == null)
            {
                return NotFound("Not found");
            }
            return Ok(model);
        }
        [HttpPost]

        public IActionResult Create([FromBody] MedicineReq model)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            Medicine medicine = new();
            medicine.Name = model.Name;
            medicine.Brand = model.Brand;
            medicine.PricePerUnit = model.PricePerUnit;
            medicine.TaxPercentage = model.TaxPercentage;
            medicine.StockQuantity = model.StockQuantity;
            medicine.MedicineTypeId = model.MedicineTypeId;

            _context.Medicine.Add(medicine);
            _context.SaveChanges();

            MedicineDto medicineDto = new(medicine.Id, medicine.Name, medicine.Brand, medicine.PricePerUnit,
                medicine.TaxPercentage, medicine.StockQuantity, medicine.MedicineTypeId);
            return Ok(medicineDto);
        }

        [HttpGet("low-stock")]
        public IActionResult LowStock([FromQuery] int threshold = 10)
        {
            var list = _context.Medicine.Where(m => m.StockQuantity < threshold).ToList();
            return Ok(list);
        }

        [HttpPut("{id}")]

        public IActionResult Update(int id, [FromBody] MedicineReq model)
        {
            if (!ModelState.IsValid)
            {
                return NotFound();
            }
            Medicine? medicine = _context.Medicine.Find(id);
            medicine.Name = model.Name;
            medicine.Brand = model.Brand;
            medicine.PricePerUnit = model.PricePerUnit;
            medicine.TaxPercentage = model.TaxPercentage;
            medicine.StockQuantity = model.StockQuantity;

            _context.Medicine.Update(medicine);
            _context.SaveChanges();

            return Ok(new MedicineDto(medicine.Id, medicine.Name, medicine.Brand,
                medicine.PricePerUnit, medicine.TaxPercentage, medicine.StockQuantity, medicine.MedicineTypeId));
        }
        [HttpDelete("{id}")]

        public IActionResult Del(int id)
        {
            var medicine = _context.Medicine.FirstOrDefault(m => m.Id == id);
            if (medicine == null)
            {
                return NotFound("Medicine not found");
            }
            _context.Medicine.Remove(medicine);
            _context.SaveChanges();

            return Ok("Deleted");
        }
    }
}