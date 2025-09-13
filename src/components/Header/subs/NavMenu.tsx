import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
interface NavItem {
	id: string | number;
	label: string;
	name: string;
}

const apiUrl = import.meta.env.VITE_API_URL;

const fetchNavItems = async (): Promise<NavItem[]> => {
	try {
		const response = await fetch(`${apiUrl}/api/fetchAllCategories`);
		if (!response.ok) {
			throw new Error("Products not found");
		}
		const data = await response.json();
		return Array.isArray(data) ? data : [data];
	} catch (error) {
		console.error("Error fetching data:", error);
		throw error;
	}
};

export const NavMenu = () => {
	const [navItems, setNavItems] = useState<NavItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const loadNavItems = async () => {
			try {
				setLoading(true);
				setError(null);
				const items = await fetchNavItems();
				setNavItems(items);
			} catch (err) {
				const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
				setError(errorMessage);
				setNavItems([]); // Set to empty array on error
			} finally {
				setLoading(false);
			}
		};

		loadNavItems();
	}, []);

	if (loading) {
		return (
			<nav>
				<div>Loading navigation...</div>
			</nav>
		);
	}

	if (error) {
		return (
			<nav>
				<div>Error loading navigation: {error}</div>
			</nav>
		);
	}

	return (
		<nav>
			<ul className="flex flex-col space-y-0.5 sm:flex-row sm:space-x-4 sm:p-3 sm:pl-0">
				{navItems.map((item, index) => (
					<li key={item.id || index}>
						<Link
							to={`/category/${item.name}`}
							className="text-black 
    						no-underline 
    						hover:text-gray-700 
    						focus:text-gray-600 
    						transition-colors 
    						duration-200">
							{item.label || `Item ${index + 1}`}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
};
