import { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function ServicesList() {
	const [services, setServices] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const { addToCart } = useCart();

	useEffect(() => {
		setLoading(true);
		axios
			.get('/services')
			.then((response) => {
				setServices(response.data);
				setLoading(false);
			})
			.catch((error) => {
				setError('Failed to load services');
				setLoading(false);
			});
	}, []);

	if (loading)
		return (
			<div className='flex justify-center items-center h-64'>Loading...</div>
		);
	if (error) return <div className='text-red-500 text-center'>{error}</div>;

	return (
		<div className='container mx-auto p-4'>
			<h1 className='text-2xl font-bold mb-4'>Services</h1>
			<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
				{services.map((service) => (
					<div
						key={service.id}
						className='border p-6 rounded-lg shadow-md hover:shadow-lg transition'
					>
						<h2 className='text-xl font-semibold mb-2'>{service.name}</h2>
						<p className='text-gray-600 mb-2'>{service.description}</p>
						<p className='mb-2'>Duration: {service.durationMinutes} minutes</p>
						<p className='font-bold text-green-600 mb-4'>
							Price: ${service.price}
						</p>
						<button
							onClick={() => addToCart(service)}
							className='w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition'
							disabled={loading}
						>
							Add to Cart
						</button>
					</div>
				))}
			</div>
		</div>
	);
}

export default ServicesList;
