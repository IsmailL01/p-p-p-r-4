import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const UserContext = createContext<any>(null);

axios.defaults.baseURL = 'http://localhost:5000/api';

// JWT interceptor
axios.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export function UserProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<any>(null);
	const [loading, setLoading] = useState(true);
	const { clearCart } = useCart();

	const getMe = async () => {
		const res = await axios.get('/auth/me');
		return res.data;
	};

	useEffect(() => {
		const token = localStorage.getItem('token');

		if (!token) {
			setLoading(false);
			return;
		}

		getMe()
			.then((u) => setUser(u))
			.catch(() => {
				localStorage.removeItem('token');
				setUser(null);
			})
			.finally(() => setLoading(false));
	}, []);

	const login = async (token: string) => {
		localStorage.setItem('token', token);

		try {
			const me = await getMe();
			setUser(me);
		} catch {
			localStorage.removeItem('token');
			setUser(null);
		}
	};

	const logout = () => {
		setUser(null);
		localStorage.removeItem('token');
		axios.post('/auth/logout').catch(() => {});

		clearCart();
	};

	return (
		<UserContext.Provider value={{ user, login, logout, loading }}>
			{children}
		</UserContext.Provider>
	);
}

export function useUser() {
	return useContext(UserContext);
}
