// using Microsoft.AspNetCore.Authorization;
// using Microsoft.AspNetCore.Mvc;
// using Microsoft.EntityFrameworkCore;
// using System.Security.Claims;

// [Route("api/[controller]")]
// [ApiController]
// [Authorize]
// public class CartController : ControllerBase
// {
//     private readonly StoreContext _context;

//     public CartController(StoreContext context)
//     {
//         _context = context;
//     }

//     [HttpPost("add")]
//     public async Task<ActionResult> AddToCart([FromBody] CartItemDto item)
//     {
//         if (!ModelState.IsValid) return BadRequest(ModelState);

//         var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
//         var existing = await _context.CartItems.FirstOrDefaultAsync(c => c.UserId == userId && c.ServiceId == item.ServiceId);
//         if (existing != null)
//         {
//             existing.Quantity += item.Quantity;
//         }
//         else
//         {
//             var cartItem = new CartItem
//             {
//                 UserId = userId,
//                 ServiceId = item.ServiceId,
//                 Quantity = item.Quantity
//             };
//             _context.CartItems.Add(cartItem);
//         }

//         await _context.SaveChangesAsync();
//         return Ok(new { message = "Item added to cart" });
//     }

//     [HttpGet]
//     public async Task<ActionResult<IEnumerable<object>>> GetCart()
//     {
//         var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
//         var items = await _context.CartItems
//             .Where(c => c.UserId == userId)
//             .Include(c => c.Service)
//             .Select(c => new
//             {
//                 id = c.Id,
//                 name = c.Service.Name,
//                 price = c.Service.Price,
//                 quantity = c.Quantity
//             })
//             .ToListAsync();
//         return Ok(items);
//     }

//     [HttpDelete("{id}")]
//     public async Task<IActionResult> RemoveFromCart(int id)
//     {
//         var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
//         var item = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
//         if (item == null) return NotFound(new { message = "Item not found" });

//         _context.CartItems.Remove(item);
//         await _context.SaveChangesAsync();
//         return Ok(new { message = "Item removed" });
//     }

//     [HttpPut("{id}/quantity")]
//     public async Task<IActionResult> UpdateQuantity(int id, [FromBody] int quantity)
//     {
//         var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
//         var item = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
//         if (item == null) return NotFound(new { message = "Item not found" });

//         if (quantity <= 0)
//         {
//             _context.CartItems.Remove(item);
//         }
//         else
//         {
//             item.Quantity = quantity;
//         }

//         await _context.SaveChangesAsync();
//         return Ok(new { message = "Quantity updated" });
//     }
// }

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class CartController : ControllerBase
{
    private readonly StoreContext _context;

    public CartController(StoreContext context)
    {
        _context = context;
    }

    // DTO для добавления товара
    public class CartItemDto
    {
        public int ServiceId { get; set; }
        public int Quantity { get; set; } = 1;
    }

    // DTO для обновления количества
    public class UpdateQuantityDto
    {
        public int Quantity { get; set; }
    }

    // Добавление товара в корзину
    [HttpPost("add")]
    public async Task<ActionResult> AddToCart([FromBody] CartItemDto item)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var existing = await _context.CartItems
            .FirstOrDefaultAsync(c => c.UserId == userId && c.ServiceId == item.ServiceId);

        if (existing != null)
        {
            existing.Quantity += item.Quantity;
        }
        else
        {
            var cartItem = new CartItem
            {
                UserId = userId,
                ServiceId = item.ServiceId,
                Quantity = item.Quantity
            };
            _context.CartItems.Add(cartItem);
        }

        await _context.SaveChangesAsync();
        return Ok(new { message = "Item added to cart" });
    }

    // Получение корзины пользователя
    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetCart()
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var items = await _context.CartItems
            .Where(c => c.UserId == userId)
            .Include(c => c.Service)
            .Select(c => new
            {
                id = c.Id,
                name = c.Service.Name,
                price = c.Service.Price,
                quantity = c.Quantity
            })
            .ToListAsync();

        return Ok(items);
    }

    // Удаление товара из корзины
    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveFromCart(int id)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var item = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (item == null) return NotFound(new { message = "Item not found" });

        _context.CartItems.Remove(item);
        await _context.SaveChangesAsync();
        return Ok(new { message = "Item removed" });
    }

    // Обновление количества товара
    [HttpPut("{id}/quantity")]
    public async Task<IActionResult> UpdateQuantity(int id, [FromBody] UpdateQuantityDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var item = await _context.CartItems.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
        if (item == null) return NotFound(new { message = "Item not found" });

        if (dto.Quantity <= 0)
        {
            _context.CartItems.Remove(item);
        }
        else
        {
            item.Quantity = dto.Quantity;
        }

        await _context.SaveChangesAsync();
        return Ok(new { message = "Quantity updated" });
    }

    // Очистка всей корзины (опционально)
    [HttpDelete("clear")]
    public async Task<IActionResult> ClearCart()
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var items = _context.CartItems.Where(c => c.UserId == userId);
        _context.CartItems.RemoveRange(items);

        await _context.SaveChangesAsync();
        return Ok(new { message = "Cart cleared" });
    }
}
