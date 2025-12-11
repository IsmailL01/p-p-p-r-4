import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/user-context';

const Navbar = () => {
	const { user, logout, loading } = useUser();
	const navigate = useNavigate();

	if (loading)
		return <div className='bg-gray-800 text-white p-4'>Loading...</div>;

	return (
		<nav className='bg-gray-800 text-white p-4 flex justify-between items-center'>
			<h1
				className='font-bold text-xl cursor-pointer hover:text-gray-300'
				onClick={() => navigate('/')}
			>
				Мой магаз
			</h1>
			<h2
				className='font-bold text-xl cursor-pointer hover:text-gray-300'
				onClick={() => navigate('/cart')}
			>
				Корзина
			</h2>
			<div className='flex items-center gap-4'>
				{user ? (
					<>
						<span>Hello, {user.email}</span>
						<button
							onClick={logout}
							className='bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition'
						>
							Logout
						</button>
					</>
				) : (
					<>
						<button
							className='bg-amber-500 px-4 py-2 rounded hover:bg-amber-600 transition'
							onClick={() => navigate('/login')}
						>
							Login
						</button>
						<button
							className='bg-amber-500 px-4 py-2 rounded hover:bg-amber-600 transition'
							onClick={() => navigate('/register')}
						>
							Register
						</button>
					</>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
