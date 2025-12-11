using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class User
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Required]
    public  string? Email { get; set; }

    [Required]
    public string? PasswordHash { get; set; }

    public int RoleId { get; set; }
    public Role? Role { get; set; }
}