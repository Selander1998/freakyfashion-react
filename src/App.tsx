import "./App.css";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ReactNode } from "react";
import { useAuth } from "./hooks/authContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Footer } from "./components/Footer";
import { Landingpage } from "./components/Landingpage";
import { ProductDetailsPage } from "./views/ProductDetailsPage";
import { BasketPage } from "./views/BasketPage";
import { CheckoutPage } from "./views/CheckoutPage";
import { SearchPage } from "./views/SearchPage";
import { AdminProductListPage } from "./views/AdminPages/ProductListPage";
import { AdminNewProductPage } from "./views/AdminPages/NewProductPage";
import { FavoritesPage } from "./views/FavoritesPage";
import { LoginPage } from "./views/LoginPage";
import { AuthProvider } from "./hooks/authContext";
import { OrderPage } from "./views/OrderPage";
import { NewsPage } from "./views/NewsPage";
import { RegisterPage } from "./views/RegisterPage";
import { AdminCategoriesListPage } from "./views/AdminPages/CategoriesListPage";
import { AdminNewCategoryPage } from "./views/AdminPages/NewCategoryPage";
import { CategoryPage } from "./views/CategoryPage";

interface ProtectedAdminRouteProps {
	children: ReactNode;
}

const ProtectedAdminRoute = ({ children }: ProtectedAdminRouteProps) => {
	const { user, isLoading } = useAuth();

	if (isLoading) {
		return <div>Loading...</div>;
	}

	if (!user || !user.admin) {
		return <Navigate to="/login" replace />;
	}

	return <>{children}</>;
};

const ConditionalHero = () => {
	const location = useLocation();
	const paths = [
		"/products/",
		"/basket",
		"/checkout",
		"/search",
		"/login",
		"/news",
		"/favorites",
		"/order",
		"/register",
	];
	const match = location.pathname.startsWith("/products/") || paths.includes(location.pathname);

	return match ? null : <Hero />;
};

const AppContent = () => {
	const location = useLocation();
	const isAdminRoute = location.pathname.startsWith("/admin");

	return (
		<div className={`App ${isAdminRoute ? "p-0" : "p-4"}`}>
			{!isAdminRoute && <Header />}
			{!isAdminRoute && <ConditionalHero />}
			<Routes>
				<Route path="/" element={<Landingpage />} />
				<Route path="/products/:name" element={<ProductDetailsPage />} />
				<Route path="/category/:name" element={<CategoryPage />} />
				<Route path="news" element={<NewsPage />} />
				<Route path="favorites" element={<FavoritesPage />} />
				<Route path="basket" element={<BasketPage />} />
				<Route path="register" element={<RegisterPage />} />
				<Route path="login" element={<LoginPage />} />
				<Route path="checkout" element={<CheckoutPage />} />
				<Route path="order" element={<OrderPage />} />
				<Route path="search" element={<SearchPage />} />

				<Route
					path="admin/products"
					element={
						<ProtectedAdminRoute>
							<AdminProductListPage />
						</ProtectedAdminRoute>
					}
				/>
				<Route
					path="admin/products/new"
					element={
						<ProtectedAdminRoute>
							<AdminNewProductPage />
						</ProtectedAdminRoute>
					}
				/>
				<Route
					path="admin/categories"
					element={
						<ProtectedAdminRoute>
							<AdminCategoriesListPage />
						</ProtectedAdminRoute>
					}
				/>
				<Route
					path="admin/categories/new"
					element={
						<ProtectedAdminRoute>
							<AdminNewCategoryPage />
						</ProtectedAdminRoute>
					}
				/>
			</Routes>
			{!isAdminRoute && <Footer />}
		</div>
	);
};

export const App = () => {
	return (
		<BrowserRouter>
			<AuthProvider>
				<AppContent />
			</AuthProvider>
		</BrowserRouter>
	);
};
