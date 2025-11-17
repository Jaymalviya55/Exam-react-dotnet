using System.ComponentModel.DataAnnotations;

namespace MedicalAPI.Dtos
{
    public class MedicineTypeReq
    {
        [StringLength(maximumLength: 255, MinimumLength = 5, ErrorMessage = "Name cannot exceed 255 characters.")]
        [Required]
        public string Name { get; set; } = null!;
    }
}
