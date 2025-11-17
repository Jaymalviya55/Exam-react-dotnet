using MedicalAPI.Modals;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;

namespace MedicalAPI.AppDbContext
{
    public sealed class MedicalDbContext(DbContextOptions options) : DbContext(options)
    {
        public DbSet<MedicineType> MedicineType { get; set; }

        public DbSet<Medicine> Medicine { get; set; }

        public DbSet<CustomerMedicinePurchase> CustomerMedicinePurchase { get; set; }

        public DbSet<CustomerMedicinePurchaseItem> CustomerMedicinePurchaseItem { get; set; }
    }
}
