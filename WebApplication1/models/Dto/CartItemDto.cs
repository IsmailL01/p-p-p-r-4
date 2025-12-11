using System.ComponentModel.DataAnnotations;

public class CartItemDto
{
    [Required]
    public int ServiceId { get; set; }
    [Required]
    public int Quantity { get; set; }
}