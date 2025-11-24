using Azure.Core;
using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;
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
        public OkObjectResult GetAll()
        {
            List<MedicineDto> medicineDto = _context.Medicine.Join
                (_context.MedicineType,
                  medicine => medicine.MedicineTypeId,
                  medicinetype => medicinetype.Id,
                  (medicine, medicinetype) => new { medicine, medicinetype }
                ).Select(m => new MedicineDto(m.medicine.Id, m.medicine.Name, m.medicinetype.Id, m.medicinetype.Name, m.medicine.Brand,
                m.medicine.PricePerUnit, m.medicine.TaxPercentage, m.medicine.StockQuantity)).
                ToList();

            return Ok(medicineDto);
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

        public IActionResult Create([FromBody] MedicineReq request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            MedicineType? type = _context.MedicineType.Find(request.MedicineTypeId);
            if (type == null)
            {
                return NotFound("Medicine Type not found");
            }

            Medicine medicine = new()
            {
                Name = request.Name,
                MedicineTypeId = request.MedicineTypeId,
                Brand = request.Brand,
                PricePerUnit = request.PricePerUnit,
                TaxPercentage = request.TaxPercentage,
                StockQuantity = request.StockQuantity,

            };

            _context.Medicine.Add(medicine);
            _context.SaveChanges();
            return Ok(new MedicineDto(medicine.Id, medicine.Name, type.Id, type.Name, medicine.Brand, medicine.PricePerUnit, medicine.TaxPercentage, medicine.StockQuantity));
        }
        [HttpGet("low-stock")]
        public IActionResult LowStock()
        {
            var list = _context.Medicine.Where(m => m.StockQuantity <= 10).ToList();
            return Ok(list);
        }


        [HttpPut("{id}")]
        public IActionResult UpdateMedicineQuantity(int id, [FromBody] MedicineReq request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            Medicine? medicine = _context.Medicine.Find(id);
            if (medicine == null)
            {
                return NotFound("Medicine not found");
            }

            MedicineType? type = _context.MedicineType.Find(request.MedicineTypeId);
            if (type == null)
            {
                return BadRequest("Medicine type not found");
            }
            medicine.Name = request.Name;
            medicine.MedicineTypeId = request.MedicineTypeId;
            medicine.Brand = request.Brand;
            medicine.PricePerUnit = request.PricePerUnit;
            medicine.TaxPercentage = request.TaxPercentage;
            medicine.StockQuantity = request.StockQuantity;
            _context.SaveChanges();
            MedicineDto dto = new MedicineDto(medicine.Id, medicine.Name, type.Id, type.Name, medicine.Brand, medicine.PricePerUnit, medicine.TaxPercentage, medicine.StockQuantity);
            return Ok(dto);
        }


    }

}





