import { useCart } from '../context/CartContext';

function Cart() {
	const { cart, removeFromCart, updateQuantity } = useCart();

	const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

	if (cart.length === 0)
		return <p className='text-center py-8 text-gray-500'>Your cart is empty</p>;

	return (
		<div className='container mx-auto p-4 max-w-2xl'>
			<h1 className='text-2xl font-bold mb-4'>Cart</h1>
			<div className='space-y-4'>
				{cart.map((item) => (
					<div
						key={item.id}
						className='flex justify-between items-center border-b py-4'
					>
						<div className='flex-1'>
							<h3 className='font-semibold'>{item.name}</h3>
							<p className='text-gray-600'>Price: ${item.price}</p>
							<input
								type='number'
								min='1'
								value={item.quantity}
								onChange={(e) =>
									updateQuantity(item.id, parseInt(e.target.value) || 1)
								}
								className='w-16 border rounded p-1 mt-1'
							/>
						</div>
						<div className='flex items-center gap-4'>
							<span className='font-bold'>
								${(item.price * item.quantity).toFixed(2)}
							</span>
							<button
								onClick={() => removeFromCart(item.id)}
								className='text-red-500 hover:text-red-700'
							>
								Remove
							</button>
						</div>
					</div>
				))}
				<div className='pt-4 border-t'>
					<p className='text-xl font-bold'>Total: ${total.toFixed(2)}</p>
				</div>
			</div>
		</div>
	);
}

export default Cart;
