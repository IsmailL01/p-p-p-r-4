public class CartItem
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public User? User { get; set; }

    public int ServiceId { get; set; }
    public Service? Service { get; set; }

    public int Quantity { get; set; }
    public decimal Price { get; set; }
}
