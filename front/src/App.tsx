import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import ServicesList from './components/ServicesList';
import Login from './components/Login';
import { CartProvider } from './context/CartContext';

import Navbar from './components/navbar';
import Register from './components/Register';
import { UserProvider } from './hooks/user-context';
import Cart from './components/Cart';

function App() {
	return (
		<CartProvider>
			<UserProvider>
				<BrowserRouter>
					<Routes>
						<Route
							path='/'
							element={
								<>
									<Navbar />
									<Outlet />
								</>
							}
						>
							<Route index element={<ServicesList />} />
							<Route path='/login' element={<Login />} />
							<Route path='/register' element={<Register />} />
							<Route path='/cart' element={<Cart />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</UserProvider>
		</CartProvider>
	);
}

export default App;
