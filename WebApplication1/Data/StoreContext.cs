using Microsoft.EntityFrameworkCore;
using BCrypt.Net;

public class StoreContext : DbContext
{
    public StoreContext(DbContextOptions<StoreContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<Service> Services { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<Payment> Payments { get; set; }
    public DbSet<CartItem> CartItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Role>().HasData(
            new Role { Id = 1, Name = "User" },
            new Role { Id = 2, Name = "Admin" }
        );

        // Связи
        modelBuilder.Entity<User>()
            .HasOne(u => u.Role)
            .WithMany(r => r.Users)
            .HasForeignKey(u => u.RoleId);

        modelBuilder.Entity<CartItem>()
            .HasOne(c => c.User)
            .WithMany()
            .HasForeignKey(c => c.UserId);

        modelBuilder.Entity<CartItem>()
            .HasOne(c => c.Service)
            .WithMany()
            .HasForeignKey(c => c.ServiceId);

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.User)
            .WithMany()
            .HasForeignKey(a => a.UserId);

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.Service)
            .WithMany()
            .HasForeignKey(a => a.ServiceId);

        modelBuilder.Entity<Appointment>()
            .HasOne(a => a.Payment)
            .WithMany()
            .HasForeignKey(a => a.PaymentId);

        modelBuilder.Entity<Payment>()
            .HasOne(p => p.User)
            .WithMany()
            .HasForeignKey(p => p.UserId);
    }

    public static void SeedData(StoreContext context)
    {
        try
        {
            Console.WriteLine("Starting database seeding...");

            if (!context.Roles.Any())
            {
                Console.WriteLine("Seeding Roles...");
                context.Roles.AddRange(
                    new Role { Id = 1, Name = "User" },
                    new Role { Id = 2, Name = "Admin" }
                );
                context.SaveChanges();
            }

            if (!context.Users.Any())
            {
                Console.WriteLine("Seeding Users...");
                var passwordHash = BCrypt.Net.BCrypt.HashPassword("password123");
                context.Users.AddRange(
                    new User { Id = 1, Email = "user1@example.com", PasswordHash = passwordHash, RoleId = 1 },
                    new User { Id = 2, Email = "admin@example.com", PasswordHash = passwordHash, RoleId = 2 }
                );
                context.SaveChanges();
            }

            if (!context.Services.Any())
            {
                Console.WriteLine("Seeding Services...");
                context.Services.AddRange(
                    new Service { Id = 1, Name = "Haircut", Description = "Standard haircut service", DurationMinutes = 30, Price = 25.00m },
                    new Service { Id = 2, Name = "Shave", Description = "Classic shave", DurationMinutes = 15, Price = 15.00m },
                    new Service { Id = 3, Name = "Hair Coloring", Description = "Full hair coloring", DurationMinutes = 120, Price = 100.00m }
                );
                context.SaveChanges();
            }

            if (!context.Payments.Any())
            {
                Console.WriteLine("Seeding Payments...");
                context.Payments.AddRange(
                    new Payment { Id = 1, UserId = 1, Amount = 25.00m, PaymentDate = new DateTime(2025, 10, 24, 10, 0, 0, DateTimeKind.Utc), Status = "Completed" },
                    new Payment { Id = 2, UserId = 1, Amount = 35.00m, PaymentDate = new DateTime(2025, 10, 24, 12, 0, 0, DateTimeKind.Utc), Status = "Completed" }
                );
                context.SaveChanges();
            }

            if (!context.Appointments.Any())
            {
                Console.WriteLine("Seeding Appointments...");
                context.Appointments.AddRange(
                    new Appointment { Id = 1, UserId = 1, ServiceId = 1, DateTime = new DateTime(2025, 10, 25, 14, 0, 0, DateTimeKind.Utc), PaymentId = 1 },
                    new Appointment { Id = 2, UserId = 1, ServiceId = 2, DateTime = new DateTime(2025, 10, 25, 15, 0, 0, DateTimeKind.Utc), PaymentId = 2 }
                );
                context.SaveChanges();
            }

            Console.WriteLine("Seeding completed.");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Seeding failed: {ex.Message}");
            throw;
        }
    }
}