import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useFavorites } from "../../hooks/useFavorites"; // <-- your custom hook

const apiUrl = import.meta.env.VITE_API_URL;

type Article = {
	id: number;
	name: string;
	price: number;
	slug: string;
	brand: string;
	createdAt: string;
};

const isItemNew = (createdAt: Date) => {
	const today = new Date();
	const dayDifference = (today.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24);
	return dayDifference < 7;
};

const isItemHidden = (createdAt: Date) => {
	const now = new Date();
	return createdAt.getTime() > now.getTime();
};

const Card = ({ article }: { article: Article }) => {
	const { toggleFavorite, isFavorited } = useFavorites();
	const createdAt = new Date(article.createdAt);

	if (isItemHidden(createdAt)) return null;

	return (
		<div className="relative flex flex-col p-1">
			{isItemNew(createdAt) && (
				<p className="absolute top-4 left-4 bg-green-400 text-white text-sm px-2 py-1 rounded border-2 border-white z-10">
					Nyhet
				</p>
			)}
			<a href={`/products/${article.name}`}>
				<img
					src={`${apiUrl}/images/products/${article.slug}.png`}
					alt={article.name}
					className="w-full h-[500px] object-cover"
				/>
			</a>
			<div className="flex flex-col justify-between flex-1 mt-4">
				<div className="flex justify-between items-center">
					<h3 className="text-sm font-medium">{article.name}</h3>
					<span className="text-sm">{article.price}kr</span>
				</div>
				<span className="text-sm text-gray-600 mt-1">{article.brand}</span>
			</div>
			<button className="absolute bottom-22 right-8" onClick={() => toggleFavorite(article.id)}>
				<FontAwesomeIcon
					icon={faHeart}
					className={`text-2xl ${isFavorited(article.id) ? "text-red-500" : "text-black"}`}
				/>
			</button>
		</div>
	);
};

export const FavoritesPage = () => {
	const { favorites } = useFavorites();
	const [articles, setArticles] = useState<Article[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchFavorites = async () => {
			if (favorites.length === 0) {
				setArticles([]);
				setLoading(false);
				return;
			}

			try {
				setLoading(true);
				setError(null);

				const response = await fetch(`${apiUrl}/api/fetchAllArticles`);
				if (!response.ok) throw new Error("Failed to fetch articles");

				const data: Article[] = await response.json();

				const filtered = data.filter((article) => favorites.includes(article.id));
				setArticles(filtered);
			} catch (err: unknown) {
				if (err instanceof Error) {
					setError(err.message);
				} else {
					setError("An unknown error occurred");
				}
			} finally {
				setLoading(false);
			}
		};

		fetchFavorites();
	}, [favorites]);

	if (loading) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<p className="text-lg">Loading...</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<div className="text-center">
					<h2 className="text-xl font-semibold mb-2">Error</h2>
					<p className="text-red-600">{error}</p>
				</div>
			</div>
		);
	}

	if (articles.length === 0) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<div className="text-center">
					<h2 className="text-xl font-semibold mb-2">Inga favoriter</h2>
					<p className="text-gray-600">Du har inte sparat några favoriter.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold mb-2">Mina Favoriter</h1>
				<p className="text-gray-600">
					{articles.length} {articles.length === 1 ? "artikel" : "artiklar"}
				</p>
			</div>
			<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
				{articles.map((article) => (
					<Card key={article.id} article={article} />
				))}
			</div>
		</div>
	);
};
