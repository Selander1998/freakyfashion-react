import { useEffect, useState } from "react";
const apiUrl = import.meta.env.VITE_API_URL;

export type Category = {
	id: number;
	name: string;
	label: string;
	createdAt: Date;
	updatedAt: Date;
	deletedAt?: Date;
};

export const useCategories = () => {
	const [categories, setCategories] = useState<Category[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	useEffect(() => {
		setLoading(true);
		const fetchArticles = async () => {
			try {
				const response = await fetch(`${apiUrl}/api/fetchAllCategories/`);
				if (!response.ok) {
					throw Error(response.statusText);
				}
				const result = (await response.json()) as Category[];
				setCategories(result);
				setLoading(false);
			} catch (error: unknown) {
				setError(`Could not fetch articles: ${error}`);
			}
		};
		fetchArticles();
	}, []);
	return { categories, error, loading };
};
