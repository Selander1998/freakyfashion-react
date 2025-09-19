import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./authContext";

const apiUrl = import.meta.env.VITE_API_URL;
const FAVORITES_STORAGE_KEY = "favorites";

interface Favorite {
	itemId: number;
}

export const useFavorites = () => {
	const { user } = useAuth();
	const [favorites, setFavorites] = useState<number[]>([]);
	const [loading, setLoading] = useState(false);
	const loadFavorites = useCallback(async () => {
		setLoading(true);

		if (user) {
			try {
				const token = localStorage.getItem("token");
				const response = await fetch(`${apiUrl}/api/fetchFavorites`, {
					headers: { Authorization: `Bearer ${token}` },
				});

				if (response.ok) {
					const data = await response.json();
					setFavorites(data.favorites.map((fav: Favorite) => fav.itemId));
				}
			} catch (error) {
				console.error("Failed to load favorites from API:", error);
			}
		} else {
			const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
			if (storedFavorites) {
				try {
					setFavorites(JSON.parse(storedFavorites));
				} catch (error) {
					console.error("Failed to parse stored favorites:", error);
					setFavorites([]);
				}
			}
		}

		setLoading(false);
	}, [user]);

	useEffect(() => {
		loadFavorites();
	}, [user, loadFavorites]);

	const toggleFavorite = useCallback(
		async (itemId: number) => {
			const isFavorited = favorites.includes(itemId);

			if (user) {
				try {
					const token = localStorage.getItem("token");
					const url = isFavorited
						? `${apiUrl}/api/removeFavorite/${itemId}`
						: `${apiUrl}/api/addFavorite`;

					const response = await fetch(url, {
						method: "POST",
						headers: {
							"Content-Type": "application/json",
							Authorization: `Bearer ${token}`,
						},
						body: isFavorited ? undefined : JSON.stringify({ itemId }),
					});

					if (response.ok) {
						setFavorites((prev) =>
							isFavorited ? prev.filter((id) => id !== itemId) : [...prev, itemId]
						);
					} else {
						console.error("Failed to update favorite on server");
					}
				} catch (error) {
					console.error("Failed to sync favorite with API:", error);
				}
			} else {
				const newFavorites = isFavorited
					? favorites.filter((id) => id !== itemId)
					: [...favorites, itemId];

				setFavorites(newFavorites);
				localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(newFavorites));
			}
		},
		[favorites, user]
	);

	const isFavorited = useCallback(
		(itemId: number) => {
			return favorites.includes(itemId);
		},
		[favorites]
	);

	const syncLocalFavoritesToAPI = useCallback(async () => {
		if (!user) return;

		const localFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
		if (!localFavorites) return;

		try {
			const favoriteIds = JSON.parse(localFavorites);
			if (favoriteIds.length === 0) return;

			const token = localStorage.getItem("token");
			const response = await fetch(`${apiUrl}/api/syncFavorites`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({ itemIds: favoriteIds }),
			});

			if (response.ok) {
				localStorage.removeItem(FAVORITES_STORAGE_KEY);
				loadFavorites();
			}
		} catch (error) {
			console.error("Failed to sync local favorites to API:", error);
		}
	}, [user, loadFavorites]);

	useEffect(() => {
		if (user) {
			syncLocalFavoritesToAPI();
		}
	}, [user, syncLocalFavoritesToAPI]);

	return {
		favorites,
		loading,
		toggleFavorite,
		isFavorited,
		syncLocalFavoritesToAPI,
	};
};
