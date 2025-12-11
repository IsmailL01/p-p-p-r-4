import { useState, useEffect } from 'react';
import axios from 'axios';

export const useAuth = () => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	const fetchUser = async () => {
		try {
			const res = await axios.get('http://localhost:5000/api/auth/me', {
				withCredentials: true,
			});
			setUser(res.data);
		} catch {
			setUser(null);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchUser();
	}, []);

	return { user, loading, fetchUser };
};
