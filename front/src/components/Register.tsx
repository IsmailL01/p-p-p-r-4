import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface FormData {
	email: string;
	password: string;
	confirmPassword: string;
}

function Register() {
	const [formData, setFormData] = useState<FormData>({
		email: '',
		password: '',
		confirmPassword: '',
	});
	const [errors, setErrors] = useState<{ [key: string]: string }>({});
	const [loading, setLoading] = useState(false);
	const [apiError, setApiError] = useState<string | null>(null);
	const navigate = useNavigate();

	const validateForm = (): { [key: string]: string } => {
		const newErrors: { [key: string]: string } = {};
		if (!formData.email) newErrors.email = 'Email is required';
		else if (!/\S+@\S+\.\S+/.test(formData.email))
			newErrors.email = 'Invalid email';
		if (!formData.password) newErrors.password = 'Password is required';
		else if (formData.password.length < 6)
			newErrors.password = 'Password must be at least 6 characters';
		if (!formData.confirmPassword)
			newErrors.confirmPassword = 'Confirm password is required';
		else if (formData.confirmPassword !== formData.password)
			newErrors.confirmPassword = 'Passwords do not match';
		return newErrors;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const validationErrors = validateForm();
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		setLoading(true);
		setApiError(null);
		try {
			const res = await axios.post('/auth/register', {
				email: formData.email,
				password: formData.password,
				confirmPassword: formData.confirmPassword,
			});
			if (res.status === 200) {
				alert('Registration successful!');
				navigate('/login');
			}
		} catch (error: any) {
			setApiError(error.response?.data?.message || 'Registration failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='container mx-auto p-4 max-w-md'>
			<h1 className='text-2xl font-bold mb-4 text-center'>Register</h1>
			<form onSubmit={handleSubmit} className='space-y-4'>
				<div>
					<input
						type='email'
						value={formData.email}
						onChange={(e) =>
							setFormData({ ...formData, email: e.target.value })
						}
						placeholder='Email'
						className='w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>
					{errors.email && (
						<p className='text-red-500 text-sm mt-1'>{errors.email}</p>
					)}
				</div>
				<div>
					<input
						type='password'
						value={formData.password}
						onChange={(e) =>
							setFormData({ ...formData, password: e.target.value })
						}
						placeholder='Password'
						className='w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>
					{errors.password && (
						<p className='text-red-500 text-sm mt-1'>{errors.password}</p>
					)}
				</div>
				<div>
					<input
						type='password'
						value={formData.confirmPassword}
						onChange={(e) =>
							setFormData({ ...formData, confirmPassword: e.target.value })
						}
						placeholder='Confirm Password'
						className='w-full border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>
					{errors.confirmPassword && (
						<p className='text-red-500 text-sm mt-1'>
							{errors.confirmPassword}
						</p>
					)}
				</div>
				{apiError && <p className='text-red-500'>{apiError}</p>}
				<button
					type='submit'
					disabled={loading}
					className='w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-gray-400 transition'
				>
					{loading ? 'Registering...' : 'Register'}
				</button>
			</form>
			<p className='text-center mt-4 text-sm'>
				Already have an account?{' '}
				<span
					className='text-blue-500 cursor-pointer hover:underline'
					onClick={() => navigate('/login')}
				>
					Login
				</span>
			</p>
		</div>
	);
}

export default Register;
