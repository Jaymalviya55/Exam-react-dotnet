
using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
    public class MedicineTypeReq
    {
       
        [StringLength(maximumLength: 100, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 100 characters.")]
        [Required]
        public string Name { get; set; } = string.Empty;
    }
}