using MedicalAPI.AppDbContext;
using MedicalAPI.Dtos;
using MedicalAPI.Modals;
using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace MedicalAPI.Controllers
{
    [Route("api/medicinetype")]
    [ApiController]
    public sealed class MedicineTypeController : ControllerBase
    {
        private readonly MedicalDbContext _context;

        public MedicineTypeController(MedicalDbContext context)
        {
            _context = context;
        }

        [HttpGet]

        public IActionResult GetAll()
        {

            List<MedicineTypeDto> medicinetypeDto = _context.MedicineType
               .Select(c => new MedicineTypeDto
               (c.Id, c.Name))
               .ToList();
            return Ok(medicinetypeDto);
        }
        [HttpGet("{id}")]
        public IActionResult GetGroupById(int id)
        {
            var model = _context.MedicineType.FirstOrDefault(g => g.Id == id);
            if (model == null)
            {
                return NotFound("Not found");
            }
            return Ok(model);
        }
        [HttpPost]
         
        public IActionResult Create([FromBody] MedicineTypeReq model)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            MedicineType medicineType = new();
            medicineType.Name = model.Name;

            _context.MedicineType.Add(medicineType);
            _context.SaveChanges();

            MedicineTypeDto medicineTypeDto = new(medicineType.Id, medicineType.Name);
            return Ok(medicineTypeDto);
        }
        [HttpPut("{id}")]

        public IActionResult Update(int id ,[FromBody] MedicineTypeReq model)
        {
            if (!ModelState.IsValid)
            {
                return NotFound();
            }
            MedicineType? medicineType = _context.MedicineType.Find(id);
            medicineType.Name = model.Name;

            _context.MedicineType.Update(medicineType);
            _context.SaveChanges();

            return Ok(new MedicineTypeDto(medicineType.Id, medicineType.Name));
        }

        [HttpDelete("{id}")]

        public IActionResult Del(int id)
        {
            var medicineType = _context.MedicineType.FirstOrDefault(m => m.Id == id);
            if (medicineType == null)
            {
                return NotFound("Medicine not found");
            }
            _context.MedicineType.Remove(medicineType);
            _context.SaveChanges();

            return Ok("Deleted");


        }
    }
}        